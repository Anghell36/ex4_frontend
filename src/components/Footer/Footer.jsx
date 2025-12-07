import"./Footer.css";


function Footer ({companyName, setCompanyName}) {
     return ( 
          <footer className="footer">
               <h1 className="footer__title">
                    {companyName}
               </h1>
               <button
               onClick={() => {
          setCompanyName("Company Name")
        }}>
               Click me
               </button>
          </footer>
      );
}

export default Footer ;