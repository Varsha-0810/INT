/*import React from 'react';
import LoginForm from './LoginForm';

function App() {
  return (
      <div className="App">
        <LoginForm />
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

import React, { useState } from 'react';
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

export default App;