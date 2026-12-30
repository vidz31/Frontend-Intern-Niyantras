Week - 2 : Read Real Code: Find the Search Component:

1. Hooks Used in the Search Component:
   a. useSearchParams() – It helps us get the search value from the URL.
   b. usePathname() – It gives us the current page path or URL.
   c. useRouter() – It helps us update the URL when we search for something without reloading the whole page.
   d. useDebouncedCallback() – It helps delay the search for a short time so that it doesn't run every time we type a letter.

2. Why Do We Use Debounce?
   I understood that debounce is used to avoid sending too many search requests to the database. For example, when I type a word like "Apple", the search shouldn't run after every letter (A, Ap, App, Appl, Apple). Instead, it waits for 300 milliseconds after I stop typing and then performs the search. If I type another letter during that time, the timer starts again.
   - Benefits of Debouncing
     - It reduces unnecessary database requests.
     - It makes the search functionality faster and smoother.
     - It avoids sending too many requests to the server.
     - It helps improve the overall performance of the application.

3. Things I Learned:
   I learned that debouncing is a useful technique in search functionality. It helps us make searching more efficient by waiting until the user stops typing before sending a request. I also understood how different hooks work together to read search parameters, get the current URL, and update the URL when the user searches.
