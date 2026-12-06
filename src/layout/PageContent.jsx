
import { Switch, Route } from "react-router-dom";

import HomePage from "../pages/HomePage";
import ShopPage from "../pages/ShopPage";
import ProductDetailPage from "../pages/ProductDetailPage";
import ContactPage from "../pages/ContactPage";
import TeamPage from "../pages/TeamPage";
import AboutPage from "../pages/AboutPage";
import SignupPage from "../pages/SignupPage";
import LoginPage from "../pages/LoginPage";

function PageContent() {
  return (
    <Switch>
      <Route exact path="/" component={HomePage} />

      <Route
        exact
        path="/shop/:gender/:categoryName/:categoryId"
        component={ShopPage}
      />

     <Route
  path="/shop/:gender?/:categoryName?/:categoryId?"
  component={ShopPage}
/>

      <Route exact path="/product/:id" component={ProductDetailPage} />

      <Route exact path="/contact" component={ContactPage} />
      <Route exact path="/team" component={TeamPage} />
      <Route exact path="/about" component={AboutPage} />
      <Route exact path="/signup" component={SignupPage} />
      <Route exact path="/login" component={LoginPage} />
    </Switch>
  );
}

export default PageContent;
