# Starbucks Database Schema

## Users
```json
{
  "id": "user_123",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "loyalty": {
    "tier": "Gold",
    "stars": 310,
    "joinedAt": "2024-01-01T00:00:00Z"
  },
  "preferences": {
    "favoriteStoreId": "store_456",
    "favoriteDrinks": ["prod_001", "prod_003"]
  }
}
```

## Products
```json
{
  "id": "prod_001",
  "name": "Caramel Macchiato",
  "category": "Hot Coffees",
  "description": "Freshly steamed milk with vanilla-flavored syrup marked with espresso and topped with a caramel drizzle for an oh-so-sweet finish.",
  "price": 4.95,
  "calories": 250,
  "flavor_notes": ["sweet", "caramel", "vanilla"],
  "temperature": "hot",
  "customization": {
    "milkOptions": ["Whole", "2%", "Oat", "Almond", "Soy"],
    "syrupOptions": ["Vanilla", "Caramel", "Hazelnut"],
    "sizes": [
      {"name": "Tall", "volume": "12 oz", "price": 4.95},
      {"name": "Grande", "volume": "16 oz", "price": 5.45},
      {"name": "Venti", "volume": "20 oz", "price": 5.95}
    ]
  },
  "imageUrl": "/images/products/caramel-macchiato.jpg",
  "isSeasonal": false
}
```

## Stores
```json
{
  "id": "store_456",
  "name": "Downtown Roastery",
  "address": "123 Coffee Lane, Coffeeville",
  "coordinates": {
    "lat": 40.7128,
    "lng": -74.0060
  },
  "hours": {
    "open": "06:00",
    "close": "21:00"
  },
  "features": ["Drive-Thru", "Mobile Order", "Oven"],
  "currentBusyLevel": "low" // updated real-time
}
```

## Orders
```json
{
  "id": "order_789",
  "userId": "user_123",
  "storeId": "store_456",
  "status": "preparing", // pending, preparing, ready, completed
  "items": [
    {
      "productId": "prod_001",
      "size": "Grande",
      "customizations": {
        "milk": "Oat",
        "syrup": "Extra Caramel"
      },
      "price": 6.25,
      "quantity": 1
    }
  ],
  "totalPrice": 6.25,
  "tax": 0.50,
  "grandTotal": 6.75,
  "starsEarned": 13,
  "createdAt": "2024-05-15T08:30:00Z",
  "estimatedPickupTime": "2024-05-15T08:45:00Z"
}
```
