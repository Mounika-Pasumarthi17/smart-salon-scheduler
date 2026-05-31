import api from './api'

export const createIntent   = (booking_id)              => api.post('/payments/create-intent/', { booking_id })
export const confirmPayment = (booking_id, intent_id)   => api.post('/payments/confirm/',        { booking_id, payment_intent_id: intent_id })
export const requestRefund  = (booking_id)              => api.post(`/payments/${booking_id}/refund/`)