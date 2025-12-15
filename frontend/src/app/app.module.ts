import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';

// Components
import { LoginComponent } from './components/login/login.component';
import { ProblemComponent } from './components/problem/problem.component';
import { WrongProblemsComponent } from './components/wrong-problems/wrong-problems.component';
import { StatisticsComponent } from './components/statistics/statistics.component';
import { ExamComponent } from './components/exam/exam.component';
import { LeaderboardComponent } from './components/leaderboard/leaderboard.component';
import { ExamHistoryComponent } from './pages/exam-history/exam-history.component';

// Pipes
import { SafeHtmlPipe } from './pipes/safe-html.pipe';

// Pages
import { HomeComponent } from './pages/home/home.component';
import { PracticeComponent } from './pages/practice/practice.component';
import { ExamDetailComponent } from './pages/exam-detail/exam-detail.component'; // 新增导入

// Guards
import { AuthGuard } from './services/auth.guard';

// Interceptors
import { HttpErrorInterceptor } from './services/http-error.interceptor';
import { JwtInterceptor } from './services/jwt.interceptor';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    ProblemComponent,
    WrongProblemsComponent,
    StatisticsComponent,
    ExamComponent,
    LeaderboardComponent,
    ExamHistoryComponent,
    HomeComponent,
    PracticeComponent,
    ExamDetailComponent, // 新增声明
    SafeHtmlPipe // 注册SafeHtml管道
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [
    AuthGuard,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: JwtInterceptor,
      multi: true
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpErrorInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }