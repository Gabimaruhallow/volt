const handler = async (event, context) => {
  // Handle CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, PATCH, OPTIONS'
  };

  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers
    };
  }

  try {
    const orderId = event.pathParameters.orderId;

    if (event.httpMethod === 'GET') {
      // Handle order retrieval
      const order = {
        id: Date.now(),
        order_id: orderId,
        status: 'initiated',
        // In production, fetch from database
      };

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(order)
      };
    }

    if (event.httpMethod === 'PATCH') {
      // Handle order update
      const body = JSON.parse(event.body);
      const {
        status,
        payment_method,
        paypal_order_id,
        payer_email
      } = body;

      const updatedOrder = {
        id: Date.now(),
        order_id: orderId,
        status: status || 'paid',
        payment_method: payment_method || 'paypal',
        paypal_order_id: paypal_order_id,
        payer_email: payer_email,
        updated_at: new Date().toISOString()
      };

      console.log('Order updated:', updatedOrder);

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(updatedOrder)
      };
    }

    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' })
    };

  } catch (error) {
    console.error('Order error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Failed to process order' })
    };
  }
};

module.exports = { handler };