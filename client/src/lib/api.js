// Posts JSON to the Express API. Never logs or stores form contents.
export async function postForm(path, payload) {
  let response;
  try {
    response = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    return { ok: false, message: 'Network error. Please check your connection and try again.', errors: {} };
  }

  let data = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  return {
    ok: response.ok && data.ok !== false,
    message: data.message || (response.ok ? 'Thank you.' : 'Something went wrong. Please try again.'),
    errors: data.errors || {},
  };
}
