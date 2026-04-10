import api from './api'

// AUTH
export const authAPI = {
  register:  (data) => api.post('/auth/register', data),
  login:     (data) => api.post('/auth/login', data),
  logout:    ()     => api.post('/auth/logout'),
  refresh:   ()     => api.post('/auth/refresh'),
  me:        ()     => api.get('/auth/me'),
}

// PRODUCTS
export const productsAPI = {
  getAll:    (params) => api.get('/products', { params }),
  getOne:    (id)     => api.get(`/products/${id}`),
  compare:   (ids)    => api.get(`/products/compare?ids=${ids.join(',')}`),
  create:    (data)   => api.post('/products', data, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update:    (id, d)  => api.put(`/products/${id}`, d, { headers: { 'Content-Type': 'multipart/form-data' } }),
  delete:    (id)     => api.delete(`/products/${id}`),
  myProducts:()       => api.get('/products/me'),
}

// VENDORS
export const vendorsAPI = {
  getStore:  (slug)  => api.get(`/vendors/${slug}`),
  updateMe:  (data)  => api.put('/vendors/me', data),
  getStats:  ()      => api.get('/vendors/me/stats'),
}

// ORDERS
export const ordersAPI = {
  create:        (data) => api.post('/orders', data),
  myOrders:      ()     => api.get('/orders/me'),
  vendorOrders:  ()     => api.get('/orders/vendor'),
  getOne:        (id)   => api.get(`/orders/${id}`),
  ship:          (id)   => api.patch(`/orders/${id}/ship`),
  confirmDelivery:(id)  => api.patch(`/orders/${id}/confirm`),
}

// PAYMENTS
export const paymentsAPI = {
  initialize: (data) => api.post('/payments/initialize', data),
  verify:     (ref)  => api.get(`/payments/verify/${ref}`),
}

// WALLETS
export const walletAPI = {
  getMe:    ()     => api.get('/wallets/me'),
  withdraw: (data) => api.post('/wallets/withdraw', data),
}

// DISPUTES
export const disputesAPI = {
  raise:   (data)  => api.post('/disputes', data),
  getAll:  ()      => api.get('/disputes'),
  getOne:  (id)    => api.get(`/disputes/${id}`),
  resolve: (id, d) => api.patch(`/disputes/${id}/resolve`, d),
}
