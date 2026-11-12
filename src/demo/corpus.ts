// Short original notes paraphrasing public React Router documentation
// (https://reactrouter.com, MIT licensed project). They are a small stand-in
// for the real documentation index that a later phase builds.
export interface Note {
  id: string
  title: string
  text: string
}

export const NOTES: readonly Note[] = [
  {
    id: 'route',
    title: 'Route',
    text: 'A route maps a URL path to a component. Routes can be nested, so a parent route renders a layout and its children render inside it.',
  },
  {
    id: 'loader',
    title: 'Loader',
    text: 'A loader is a function that fetches the data a route needs before the page renders. The component reads the result with the useLoaderData hook, so it never renders without its data.',
  },
  {
    id: 'action',
    title: 'Action',
    text: 'An action handles mutations such as a form submission. It runs on the route that receives the submit, and can create, update or delete data.',
  },
  {
    id: 'form',
    title: 'Form',
    text: 'The Form component submits to a route action. It works as a normal HTML form even before JavaScript loads, and upgrades to a client-side submit afterwards.',
  },
  {
    id: 'revalidation',
    title: 'Revalidation',
    text: 'After an action finishes, the loaders on the page run again so that the screen shows fresh data without a manual refresh.',
  },
  {
    id: 'link',
    title: 'Link',
    text: 'The Link component renders an anchor that navigates without a full page reload. NavLink adds an active state for menus.',
  },
  {
    id: 'outlet',
    title: 'Outlet',
    text: 'An Outlet marks the place in a parent layout where the matching child route is rendered.',
  },
  {
    id: 'params',
    title: 'Dynamic segments',
    text: 'A path segment that starts with a colon, such as :userId, is dynamic. The matched value is available through the useParams hook.',
  },
  {
    id: 'error',
    title: 'Error boundaries',
    text: 'Each route can define an error boundary. It catches errors thrown while loading data, handling an action or rendering, and shows a fallback instead of breaking the whole page.',
  },
  {
    id: 'navigation',
    title: 'Pending UI',
    text: 'The useNavigation hook reports whether the router is idle, loading or submitting. Use it to show a spinner or to dim the page while a navigation is in progress.',
  },
  {
    id: 'navigate',
    title: 'Imperative navigation',
    text: 'The useNavigate hook returns a function that changes the location from code, for example after a timer or an event handler.',
  },
  {
    id: 'router',
    title: 'Data router',
    text: 'The createBrowserRouter function builds a router object from a list of routes. Creating the router this way enables loaders, actions and the other data APIs.',
  },
  {
    id: 'lazy',
    title: 'Lazy routes',
    text: 'A route can load its module on demand, so code for rarely visited pages stays out of the first download. This is code splitting at the route level.',
  },
  {
    id: 'framework',
    title: 'Framework mode',
    text: 'Version 7 can also be used as a framework, with a Vite plugin, server rendering and automatically generated types for route modules.',
  },
]
