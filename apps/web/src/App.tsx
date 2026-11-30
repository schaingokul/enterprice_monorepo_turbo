// import Dashboard from './Dashboard';
import { useState } from 'react';
import LeaveHome from './leave-time-off-components/LeaveHome';
import HandshakeLoader from './HandshakeLoader';
// import { PersonalInfoFormScreen } from './shared/form-engine/PersonalInfoFormScreen.web';
// import UsersScreen from './UsersScreen';

function App() {
 const [loading, setLoading] = useState(true);
  return (
    < >
      {/* <h1>Live API Users</h1> */}
      {/* <UsersScreen /> */}
      {/* <PersonalInfoFormScreen /> */}
      {/* <Dashboard /> */}
      <LeaveHome />;
       {/* <HandshakeLoader
        loading={loading}
        label="Connecting..."
        allowOrbit={false}
      /> */}
    </>
  );
}

export default App;