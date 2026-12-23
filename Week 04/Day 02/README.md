# Trace of one request: filter the car list by Honda

The user is logged in, is on `/cars`, and picks "Honda" in the filter.

```mermaid
sequenceDiagram
    actor User
    box Frontend
        participant Filter as CarFilter.jsx
        participant Page as CarListing.jsx
        participant Slice as carsSlice.js
        participant Client as apiClient.js
    end
    box Backend
        participant Server as server.js
        participant Model as models/Car.js
        participant DB as cars.sqlite
    end

    Note over User,Page: /cars opens CarListing (AppRoute.jsx) if a user is logged in (ProtectedRoute.jsx)

    User->>Filter: picks "Honda"
    Filter->>Page: setSelectedMake("Honda")
    Page->>Slice: dispatch setSelectedMake("Honda")
    Note over Slice: selectedMake = "Honda", page = 1
    Slice-->>Page: new state, page renders again
    Page->>Slice: useEffect dispatches fetchCars(page, per_page, sort, make)
    Note over Slice: pending: loading = true
    Slice->>Client: api.get("/cars", { params })
    Note over Client: adds the Bearer token

    Client->>Server: GET /api/cars?page=1&per_page=3&sort=&make=Honda
    Note over Server: no login check on this route
    Server->>Model: Car.findAndCountAll(where, order, limit, offset)
    Model->>DB: SELECT count and SELECT 3 rows
    DB-->>Model: count and rows
    Model-->>Server: { rows, count }

    alt success
        Server-->>Client: 200 { cars, total }
        Client-->>Slice: response.data
        Note over Slice: fulfilled: list = cars, total = total
        Slice-->>Page: new state
        Page-->>User: table shows Honda cars
    else server error
        Server-->>Client: 500 { error }
        Client-->>Slice: throws the error
        Note over Slice: rejected: error = true
        Slice-->>Page: new state
        Page-->>User: "Could not fetch cars from backend."
    end
```
