// import React from 'react';
// import { ThemeProvider } from 'styled-components';
// import GlobalStyles from './styles/GlobalStyles';
// import theme from './styles/theme';
// import Header from './components/Header/Header';
// import Hero from './components/Hero/hero';
// import Courses from './components/Courses/Courses';
// import Process from './components/Process/Process';

// // Temporary placeholder components
// const Testimonials = () => (
//    <section style={{ padding: '80px 20px', background: 'white' }}>
//       <div
//          style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}
//       >
//          <h2
//             style={{
//                color: '#1e3a8a',
//                fontSize: '2.8rem',
//                marginBottom: '20px',
//             }}
//          >
//             Student <span style={{ color: '#3b82f6' }}>Success Stories</span>
//          </h2>
//          <p
//             style={{
//                color: '#64748b',
//                maxWidth: '700px',
//                margin: '0 auto 40px',
//             }}
//          >
//             Hear from students who transformed their careers with our training
//             programs.
//          </p>
//       </div>
//    </section>
// );

// const Contact = () => (
//    <section
//       id="contact"
//       style={{ padding: '80px 20px', background: '#f8fafc' }}
//    >
//       <div
//          style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}
//       >
//          <h2
//             style={{
//                color: '#1e3a8a',
//                fontSize: '2.8rem',
//                marginBottom: '20px',
//             }}
//          >
//             Ready to <span style={{ color: '#3b82f6' }}>Start Learning?</span>
//          </h2>
//          <p
//             style={{
//                color: '#64748b',
//                maxWidth: '700px',
//                margin: '0 auto 40px',
//             }}
//          >
//             Contact me directly on WhatsApp for course inquiries and enrollment.
//          </p>
//       </div>
//    </section>
// );

// const Footer = () => (
//    <footer
//       style={{
//          padding: '60px 20px 30px',
//          background: '#1e293b',
//          color: 'white',
//          textAlign: 'center',
//       }}
//    >
//       <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
//          <div
//             style={{
//                display: 'flex',
//                justifyContent: 'space-between',
//                alignItems: 'center',
//                flexWrap: 'wrap',
//                gap: '30px',
//                marginBottom: '40px',
//             }}
//          >
//             <div style={{ textAlign: 'left' }}>
//                <h3 style={{ fontSize: '1.8rem', marginBottom: '10px' }}>
//                   Coach<span style={{ color: '#3b82f6' }}>Davidson</span>
//                </h3>
//                <p style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>
//                   Professional Digital Skills Training
//                </p>
//             </div>

//             <div style={{ textAlign: 'right' }}>
//                <p style={{ fontWeight: '600', marginBottom: '10px' }}>
//                   Contact Info
//                </p>
//                <p style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>
//                   +234 806 651 5812
//                </p>
//                <p style={{ color: '#cbd5e1', fontSize: '0.9rem' }}>
//                   nzenwatadavid7@gmail.com
//                </p>
//             </div>
//          </div>

//          <div
//             style={{
//                borderTop: '1px solid #334155',
//                paddingTop: '30px',
//                color: '#94a3b8',
//                fontSize: '0.9rem',
//             }}
//          >
//             <p>
//                &copy; {new Date().getFullYear()} Coach Davidson Digital Skills.
//                All rights reserved.
//             </p>
//             <p style={{ marginTop: '10px' }}>
//                Classes available for all levels
//             </p>
//          </div>
//       </div>
//    </footer>
// );

// function App() {
//    return (
//       <ThemeProvider theme={theme}>
//          <GlobalStyles />
//          <Header />
//          <Hero />
//          <Courses />
//          <Process />
//          <Testimonials />
//          <Contact />
//          <Footer />
//       </ThemeProvider>
//    );
// }

// export default App;
import React, { useState, useEffect } from 'react';
import { ThemeProvider } from 'styled-components';
import GlobalStyles from './styles/GlobalStyles';
import theme from './styles/theme';
import Header from './components/Header/Header';
import Hero from './components/Hero/hero';
import Courses from './components/Courses/Courses';
import Process from './components/Process/Process';
import Testimonials from './components/Testimonials/Testimonials';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import Loader from './components/Loader/Loader';

function App() {
   const [loading, setLoading] = useState(true);

   useEffect(() => {
      // Simulate loading time
      const timer = setTimeout(() => {
         setLoading(false);
      }, 1500);

      return () => clearTimeout(timer);
   }, []);

   if (loading) {
      return (
         <ThemeProvider theme={theme}>
            <GlobalStyles />
            <Loader />
         </ThemeProvider>
      );
   }

   return (
      <ThemeProvider theme={theme}>
         <GlobalStyles />
         <Header />
         <Hero />
         <Courses />
         <Process />
         <Testimonials />
         <Contact />
         <Footer />
      </ThemeProvider>
   );
}

export default App;