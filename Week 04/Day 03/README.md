# Question: 'explain how one screen in your app gets live updates, or confirm it has none.'

No, there are no live upodates in this project of 'Car Listing' (started from week 02)





- ```CarListing.jsx``` gets its cars with a simply GET Axios request
- It sends a request again to Be only when the page opens or refreshes, or when the filter is changed, sort or paginations' page number changes.
- If a new car is added, an open screen does not show it until one of those (the above points) happens or the page is refreshed. Since there are no active 
- We can make it have real time live updates by integrating websockets in it. Wer can use Socket.io. But for this we need add event listeners and event creators. AKA => https://socket.io/docs/v4/client-api/

