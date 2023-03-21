import React, { useEffect } from "react";
import AdminRoutes from './Routers/AdminRoutes'
import ParentsRoutes from './Routers/ParentsRoutes'
import TutorRoutes from './Routers/TutorRoutes'
import { BrowserRouter } from "react-router-dom";
import '../src/Assets/css/fonts.css';
import '../src/Assets/css/globalStyles.css';

const isAdmin = window.location.pathname

const styles = isAdmin.includes("admin")
  ? (() => {
      import("./Assets/css/adminStyles.css");
      return "admin-styles";
    })()
  : isAdmin.includes("user")
  ? (() => {
      import("./Assets/css/UserStyles.css");
      return "user-styles";
    })()
  : isAdmin.includes("tutor")
  ? (() => {
      import("./Assets/css/TutorStyles.css");
      return "tutor-styles";
    })()
  : "";


// {
//   isAdmin.includes("admin") ?  import("./Assets/css/adminStyles.css") : 
  
//   isAdmin.includes("user") ?  import("./Assets/css/adminStyles.css") :

//   isAdmin.includes("tutor") ?  import("./Assets/css/TutorStyles.css") : ''

//   // import("./Assets/css/UserStyles.css")
// }
  

function baseUrl() {
  return isAdmin.includes("admin") ? 'admin' :
         isAdmin.includes("user") ? 'user' :
         isAdmin.includes("tutor") ? 'tutor' : '';
}



// function baseUrl() {
//   return isAdmin.includes("admin") ? 'admin' :
//   return isAdmin.includes("user") ? 'user' :
//   return isAdmin.includes("tutor") ? 'tutor' : ''
// }
 



function App() {

//   function changeurl() {
//     var new_url = '/jia-stephens/user.html';
//     window.location.replace(new_url);
    
// }

//   useEffect(()=>{
//     changeurl();
// },[])

  // useEffect(() => {
  //   const timeout = setTimeout(() => {
  //     if(baseUrl == "user"){
  //       console.log("admin")
  //     }
  //     // 👇️ redirects to an external URL
  //     window.location.replace('/jia-stephens/admin');
  //   }, 300);

  //   return () => clearTimeout(timeout);
  // }, []);

  
  // const routes = isAdmin.includes("admin") ? (
  //   <AdminRoutes />
  //   ) : (
  //   <ParentsRoutes />
  // );

  const routes = isAdmin.includes("admin") ? <AdminRoutes /> :
               isAdmin.includes("user") ? <ParentsRoutes /> :
               isAdmin.includes("tutor") ? <TutorRoutes /> :
               null;

  return (
      <>
      <BrowserRouter basename={`/jia-stephens/${baseUrl()}`}>
        {routes}
      </BrowserRouter>
       </>
   );
}
export default App;