# Repository branch order

1. basic
2. basic-stateful-components
3. component-lifecycle
4. advanced-components
5. basic hooks
6. form
7. advanced state components

### React router

## WithRouter

In react-router-dom 5.3 we have this available, when we wrap a component with this function we get access to different route properties in the component as props like _location_, _history_, _match_.

```
import { BrowserRouter, withRouter } from "react-router-dom";
function App() {
  const HeaderWithRouter = withRouter(Header);
  return (
    <BrowserRouter>
      <HeaderWithRouter />
    </BrowserRouter>
  );
}
```

In react-router 6+ we have different hooks available to do this trick like _useParams()_, _useNavigate()_, _useLocation()_, _useMatch()_.
If we want to use withRouter with class component in recent react version do like this

```
import { useLocation, useNavigate, useParams } from "react-router-dom";

export function withRouter(Component) {
  const ComponentWithRouterProp = (props) => {
    const location = useLocation();
    const navigate = useNavigate();
    const params = useParams();
    return <Component {...props} router={{ location, navigate, params }} />;
  }

  return ComponentWithRouterProp;
}

```
