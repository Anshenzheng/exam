import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Components
import { LoginComponent } from './components/login/login.component';
import { ProblemComponent } from './components/problem/problem.component';

// Pages
import { HomeComponent } from './pages/home/home.component';
import { PracticeComponent } from './pages/practice/practice.component';
import { ExamHistoryComponent } from './pages/exam-history/exam-history.component';
import { ExamDetailComponent } from './pages/exam-detail/exam-detail.component'; // 新增导入

// New Components
import { WrongProblemsComponent } from './components/wrong-problems/wrong-problems.component';
import { StatisticsComponent } from './components/statistics/statistics.component';
import { ExamComponent } from './components/exam/exam.component';
import { LeaderboardComponent } from './components/leaderboard/leaderboard.component';

// Guards
import { AuthGuard } from './services/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'home', component: HomeComponent, canActivate: [AuthGuard] },
  { path: 'practice', component: PracticeComponent, canActivate: [AuthGuard] },
  { path: 'wrong-problems', component: WrongProblemsComponent, canActivate: [AuthGuard] },
  { path: 'statistics', component: StatisticsComponent, canActivate: [AuthGuard] },
  { path: 'exam', component: ExamComponent, canActivate: [AuthGuard] },
  { path: 'leaderboard', component: LeaderboardComponent, canActivate: [AuthGuard] },
  { path: 'exam-history', component: ExamHistoryComponent, canActivate: [AuthGuard] },
  { path: 'exam-detail/:id', component: ExamDetailComponent, canActivate: [AuthGuard] }, // 新增路由
  { path: '**', redirectTo: '/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }