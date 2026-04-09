import request from './index.js'

export function getAction(url, params) {
  const query = params ? '?' + new URLSearchParams(params).toString() : ''
  return request(`${url}${query}`, { method: 'GET' })
}

export function postAction(url, data, headers = {}) {
  return request(url, {
    method: 'POST',
    body: JSON.stringify(data),
    headers,
  })
}

export function putAction(url, data) {
  return request(url, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export function deleteAction(url, params) {
  const query = params ? '?' + new URLSearchParams(params).toString() : ''
  return request(`${url}${query}`, { method: 'DELETE' })
}
