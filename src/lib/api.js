export default class API {
  constructor(url) {
    this.url = url;
  }

  async request(method, path, values) {
    const hasBody = values !== undefined;
    const res = await fetch(`${this.url}${path}`, {
      method,
      headers: hasBody ? { "Content-Type": "application/json" } : undefined,
      body: hasBody ? JSON.stringify(values) : undefined,
    });
    if (!res.ok) {
      console.error(`${method} ${path} failed:`, res.status);
      return false;
    }
    if (res.status === 204) return true;

    return await res.json();
  }

  get(path) {
    return this.request("GET", path);
  }

  post(path, values) {
    return this.request("POST", path, values);
  }

  put(path, values) {
    return this.request("PUT", path, values);
  }

  delete(path) {
    return this.request("DELETE", path);
  }
}
