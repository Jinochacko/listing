# Listing App

Blog post listing app created with Vite and React. Testing done with Vitest and React Testing Library

## How to install

* Clone the repository
* Navigate to the app root directory (listing) with command line or terminal
* Run **npm install** to install all dependencies
* Run **npm run dev** to run the application
* Run **npm run test** to perform testing

## Technologies, tools and methodologies used

* JavaScript
* React
* React Testing Library
* HTML5
* CSS3
* Vite
* ES Lint
* Vitest
* Atomic architecture

## How it works


* Access the listing app from local with the link that get while executing the npm run dev command (eg: http://localhost:5173/). Application calls the API in the landing screen and initially loader will appear along with header.

![Loading screen](https://github.com/Jinochacko/listing/blob/master/screenshots/loading.png?raw=true)



* Once loading completes and API respond with data, the blog posts will be listed. Header will now have three options on the right end to choose the display layouts. Initially it will be "Card" and highlighted with a different color.

![Grid screen](https://github.com/Jinochacko/listing/blob/master/screenshots/card-list.png?raw=true)



* Click on the "List" option from header to see the listing layout.

![List screen](https://github.com/Jinochacko/listing/blob/master/screenshots/list-view.png?raw=true)



* Click on the "Masonry" option from header to see the masonry layout.

![Masonry screen](https://github.com/Jinochacko/listing/blob/master/screenshots/masonry-view.png?raw=true)



* If any error occurs while fetching the data, an error screen will be displayed. Header layout options will not be displayed when there is no data.

![Error screen](https://github.com/Jinochacko/listing/blob/master/screenshots/error.png?raw=true)



## Notes

* API used to fetch data is https://jsonplaceholder.typicode.com/posts. The provided API (https://jsonplaceholder.org/posts) is not responding with data when accessing it via code due to CORS error (if access through browser, it displays data).
 More details - https://stackoverflow.com/questions/45696999/fetch-unexpected-end-of-input

* Since the used API doesn't have image/thumbnail field, placeholder images are used.

