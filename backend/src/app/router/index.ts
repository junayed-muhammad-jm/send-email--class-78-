import { Router } from "express";
import { UserRoute } from "../modules/user/user.route";
import { AuthRoute } from "../modules/auth/auth.route";

const router = Router();

interface IRoute {
  path: string;
  route: Router;
}

const routeList: IRoute[] = [
  {
    path: "/user",
    route: UserRoute,
  },
  {
    path: "/auth",
    route: AuthRoute,
  },
];

routeList.forEach((route) => {
  router.use(route.path, route.route);
});

export default router;
