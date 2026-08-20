import { Route, Switch } from 'wouter';
import { NotFoundPage } from './pages/NotFoundPage';
import { QuizPage } from './pages/QuizPage';
import { AuthPage } from './pages/AuthPage';
import { AliasPage } from './pages/AliasPage';
import { GameHubPage } from './pages/GameHubPage';
import { RequireAuth } from './components/RequireAuth';
import { WallJumpPage } from './pages/WallJumpPage';
import { HomePage } from './pages/HomePage';
import { BlockBlastPage } from './pages/BlockBlastPage';
import { ProfilePage } from './pages/ProfilePage';

export default function App() {
  return (
    <Switch>
      <Route path="/"><HomePage /></Route>
      <Route path="/game"><RequireAuth><GameHubPage /></RequireAuth></Route>
      <Route path="/quiz"><RequireAuth><QuizPage /></RequireAuth></Route>
      <Route path="/alias"><RequireAuth><AliasPage /></RequireAuth></Route>
      <Route path="/wall-jump"><RequireAuth><WallJumpPage /></RequireAuth></Route>
      <Route path="/block-blast"><RequireAuth><BlockBlastPage /></RequireAuth></Route>
      <Route path="/profile"><RequireAuth><ProfilePage /></RequireAuth></Route>
      <Route path="/register"><AuthPage mode="signup" /></Route>
      <Route path="/login"><AuthPage mode="signin" /></Route>
      <Route component={NotFoundPage} />
    </Switch>
  );
}
