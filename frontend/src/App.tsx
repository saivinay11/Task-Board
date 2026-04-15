import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import MyBoard from './pages/MyBoard';
import TeamOverview from './pages/TeamOverview';
import Analytics from './pages/Analytics';
import DailyReport from './pages/DailyReport';
import Settings from './pages/Settings';
import Login from './pages/Login';

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Switch>
          <Route path="/" exact component={Login} />
          <Route path="/my-board" component={MyBoard} />
          <Route path="/team-overview" component={TeamOverview} />
          <Route path="/analytics" component={Analytics} />
          <Route path="/daily-report" component={DailyReport} />
          <Route path="/settings" component={Settings} />
        </Switch>
      </Router>
    </AuthProvider>
  );
};

export default App;