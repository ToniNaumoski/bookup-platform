import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../store/auth"; // Adjust path to your auth store
import Home from "../pages/Home.vue";
import BusinessDetail from "../pages/BusinessDetail.vue";
import Login from "../pages/Login.vue";
import Register from "../pages/Register.vue";
import Profile from "../pages/Profile.vue";
import Posts from "../pages/Post.vue";
import AddPosts from "../pages/AddPosts.Vue";
import EditPosts from "../pages/EditPosts.Vue";
import UserDashboard from "../pages/user/UserDashboard.vue";
import BusinessDashboard from "../pages/business/BusinessDashboard.vue";
import SuperAdminLogin from "../pages/SuperAdminLogin.vue";
import SuperAdminDashboard from "../pages/superadmin/SuperAdminDashboard.vue";
import BusinessReview from "../pages/admin/BusinessReview.vue";
const routes = [
  {
    path: "/",
    name: "Home",
    component: Home
    // Public route - no authentication required
   },
  {
    path: "/business/:id",
    name: "BusinessDetail",
    component: BusinessDetail,
    props: true
    // Public route - no authentication required
   },
  {
    path: "/login",
    name: "Login",
    component: Login,
    meta: { requiresGuest: true }
   },
  { path: "/register-user", 
    name: "RegisterUser", 
    component: Register,
    meta: { requiresGuest: true } 
   },
   { path: "/register-business",
    name: "RegisterBusiness",
    component: Register,
    meta: { requiresGuest: true }
   },
  { path: "/profile",
    name: "Profile",
    component: Profile,
    meta: { requiresAuth: true } // Requires authentication
  },
  { path: "/user-dashboard",
    name: "UserDashboards",
    component: UserDashboard,
    meta: { requiresAuth: true } // Requires authentication
  },
  { path: "/business-dashboard",
     name: "BusinessDashboard",
     component: BusinessDashboard,
     meta: { requiresAuth: true, requiresBusiness: true }, // Requires authentication and business role
      children: [
      // {
      //   path: "create-business",
      //   name: "CreateBusiness",
      //   component: CreateBusiness,
      //   meta: { requiresAuth: true },
      // },
      // {
      //   path: "create-reservations",
      //   name: "CreateReservations",
      //   component: CreateReservations,
      //   meta: { requiresAuth: true },
      // },
    ],
   },
  { path: "/super-admin-login", 
    name: "SuperAdminLogin", 
    component: SuperAdminLogin,
    meta: { requiresGuest: true } 
   },
  { path: "/super-admin-dashboard",
    name: "SuperAdminDashboard",
    component: SuperAdminDashboard,
    meta: { requiresAuth: true, requiresSuperAdmin: true }
   },
  { path: "/admin/business-review",
    name: "BusinessReview",
    component: BusinessReview,
    meta: { requiresAuth: true, requiresSuperAdmin: true }
   },
  { path: "/posts/:id", 
    name: "EditPosts", 
    component: EditPosts,
    meta: { requiresAuth: true } // Requires authentication
   },
  {
    path: "/:pathMatch(.*)*",
    redirect: () => ({ name: "Home" }),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();

  if (to.meta.requiresAuth) {
    if (authStore.isAuthenticated) {
      // Check if route requires super admin access
      if (to.meta.requiresSuperAdmin) {
        if (authStore.role === 'super_admin') {
          next();
        } else {
          next({
            name: 'SuperAdminLogin',
            query: { message: encodeURIComponent('Super admin access required') }
          });
        }
      }
      // Check if route requires business role
      else if (to.meta.requiresBusiness) {
        if (authStore.role === 'business') {
          next();
        } else {
          next({
            name: 'Home',
            query: { message: encodeURIComponent('Business account required to access this page') }
          });
        }
      }
      else {
        next();
      }
    } else {
      if (to.name !== 'Login' && to.name !== 'SuperAdminLogin') {
        next({
          name: 'Login',
          query: { message: encodeURIComponent('Please log in to access this page') }
        });
      } else {
        next(); // Already on Login, no redirect
      }
    }
  }
  else if (to.meta.requiresGuest) {
    if (!authStore.isAuthenticated) {
      next();
    } else {
      // For authenticated users on guest routes, just stay on the current page
      // Don't redirect to home - let them stay where they are
      next();
    }
  }
  else {
    // For public routes (like Home), allow access regardless of auth status
    next();
  }
});

// // Global navigation guard
// router.beforeEach((to, from, next) => {
//   const authStore = useAuthStore();
  
//   // Check if route requires authentication
//   if (to.meta.requiresAuth) {
//     if (authStore.isAuthenticated) {
//       // User is authenticated, allow access
//       next();
//     } else {
//       // User is not authenticated, redirect to login
//       next({ 
//         name: 'Login', 
//         query: { message: encodeURIComponent('Please log in to access this page') }
//       });
//     }
//   }
//   // Check if route requires guest (not authenticated)
//   else if (to.meta.requiresGuest) {
//     if (!authStore.isAuthenticated) {
//       // User is not authenticated, allow access
//       next();
//     } else {
//       // User is authenticated, redirect to home or dashboard
//       next({ name: 'Home' });
//     }
//   }
//   // No authentication requirement
//   else {
//     next();
//   }
// });


export default router;
