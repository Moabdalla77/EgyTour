const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";
const MOCK_DB_URL = "/mock/db.json";

async function readJson(response) {
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

async function fetchMockCollection(resource) {
  const mockDb = await fetch(MOCK_DB_URL);
  const data = await readJson(mockDb);
  return data[resource] || [];
}

async function request(resource, options = {}) {
  const response = await fetch(`${API_BASE_URL}/${resource}`, {
    headers: {
      "Content-Type": "application/json"
    },
    ...options
  });

  return readJson(response);
}

export async function getAll(resource) {
  try {
    return await request(resource);
  } catch (error) {
    if (["places", "restaurants", "hotels"].includes(resource)) {
      return fetchMockCollection(resource);
    }

    throw error;
  }
}

export async function getById(resource, id) {
  try {
    return await request(`${resource}/${id}`);
  } catch (error) {
    const collection = await getAll(resource);
    const record = collection.find((item) => item.id === id);

    if (!record) {
      throw new Error(`${resource.slice(0, -1)} not found`);
    }

    return record;
  }
}

export async function createItem(resource, payload) {
  return request(resource, {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export async function updateItem(resource, id, payload) {
  return request(`${resource}/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload)
  });
}

export async function deleteItem(resource, id) {
  return request(`${resource}/${id}`, {
    method: "DELETE"
  });
}
