import React from 'react'
import "../../../../app/globals.css";

function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

    return (
 
     <html lang="en">
       <body
       >
         {children}
       </body>
     </html>
         
 
   );
}

export default Layout
