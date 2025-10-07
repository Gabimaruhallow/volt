const handler = async (event, context) => {
  // Handle CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS'
  };

  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers
    };
  }

  try {
    if (event.httpMethod === 'POST') {
      // Handle order creation
      const body = JSON.parse(event.body);
      const {
        order_id,
        name,
        email,
        phone,
        country,
        city,
        address,
        postalCode,
        notes,
        ip,
        user_agent
      } = body;

      // Validate required fields
      if (!order_id || !name || !email || !phone || !country || !city || !address || !postalCode) {
        return {
          statusCode: 400,
          headers,
          body: JSON.stringify({ error: 'Missing required fields' })
        };
      }

      // Create order (in production, save to database)
      const order = {
        id: Date.now(),
        order_id,
        name,
        email,
        phone,
        country,
        city,
        address,
        postal_code: postalCode,
        notes: notes || null,
        price_usd: 799,
        status: 'initiated',
        ip: ip || null,
        user_agent: user_agent || null,
        created_at: new Date().toISOString()
      };

      // Store in localStorage-like solution (in production, use a real database)
      console.log('Order created:', order);

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ 
          success: true, 
          order_id: order.order_id 
        })
      };
    }

    if (event.httpMethod === 'GET') {
      // Handle order retrieval
      const orders = []; // In production, fetch from database
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          orders,
          total: orders.length,
          limit: 50,
          offset: 0
        })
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