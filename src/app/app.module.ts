import { BrowserModule } from '@angular/platform-browser';
import { ErrorHandler, NgModule } from '@angular/core';
import { IonicApp, IonicErrorHandler, IonicModule } from 'ionic-angular';
import { SplashScreen } from '@ionic-native/splash-screen';
import { StatusBar } from '@ionic-native/status-bar';
import { AuthdataProvider } from '../providers/authdata/authdata';
import { LoginTeste } from './app.component';
import { LoginPage } from '../pages/login/login';
import { HomePage } from '../pages/home/home';

@NgModule({
  declarations: [
    LoginTeste,
    LoginPage,
    HomePage
  ],
  imports: [
    BrowserModule,
    IonicModule.forRoot(LoginTeste)
  ],
  bootstrap: [IonicApp],
  entryComponents: [
    LoginTeste,
    LoginPage,
    HomePage
  ],
  providers: [
    LoginPage,
    HomePage,
    StatusBar,
    SplashScreen,
    {provide: ErrorHandler, useClass: IonicErrorHandler},
    AuthdataProvider
  ]
})
export class AppModule {}
