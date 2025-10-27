import React from "react";
import ServerStatusApp from "./ServerStatusApp";

function App() {
  return <ServerStatusApp />;
}

export default App;




/*import React from "react";
import ProductApp from "./ProductApp";

function App() {
  return (
    <div>
      <ProductApp />
    </div>
  );
}

export default App;*/





/*import React from "react";
import GreetForm from "./GreetForm";

function App() {
  return (
    <div>
      <GreetForm />
    </div>
  );
}

export default App;*/




/*import React from "react";
import Calculator from "./Calculator";

function App() {
  return (
    <div>
      <Calculator />
    </div>
  );
}

export default App;*/




/*import React from "react";
import RegisterForm from "./RegisterForm";

function App() {
  return (
    <div>
      <RegisterForm />
    </div>
  );
}

export default App;*/




/*import React from 'react';
import PasswordForm from './PasswordForm';
function App() {
 return (
 <div className="App">
 <PasswordForm />
 </div>
 );
}
export default App;*/





/* import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import StudentList from './StudentList';

function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <StudentList />
      </div>
    </Provider>
  );
}

export default App; */





/*import React, { useState } from 'react';
import Modal from './Modal';

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setIsModalOpen(true)}>Open Modal</button>
      
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2>Modal Content</h2>
        <p>This modal is rendered using React Portal!</p>
      </Modal>
    </div>
  );
};

export default App;*/