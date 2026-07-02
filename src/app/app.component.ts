import { Component } from '@angular/core';
import { Platform } from 'ionic-angular';
import { StatusBar } from '@ionic-native/status-bar';
import { SplashScreen } from '@ionic-native/splash-screen';
import { LoginPage } from '../pages/login/login';
import { HomePage } from'../pages/home/home';
import firebase from 'firebase';


@Component({
  templateUrl: 'app.html'
})
export class LoginTeste {

  rootPage:any = LoginPage;

  constructor(
    platform: Platform, 
    statusBar: StatusBar, 
    splashScreen: SplashScreen) {

    //Construtor ready app
    platform.ready().then(() => {
      statusBar.styleDefault();
      splashScreen.hide();
    });

    /**
   * This function will connect your firebase data storage from application.
   * set your params of equal your data config firebase google.
   * @param  {string} apiKey              [KeyApi your project firebase]
   * @param  {string} authDomain          [Domain your project firebase]
   * @param  {string} databaseURL         [Url your project firebase]
   * @param  {string} projectId           [Id your project firebase]
   * @param  {string} storageBucket       [Storage your project firebase]
   * @param  {string} messagingSenderId   [SenderId your project firebase]
   */

    var config = {
      apiKey:             "AIzaSyCKypRUBjU0cr3X2dFz518Z0gOoUawl2N4",
      authDomain:         "airsistemasweb-b7a76.firebaseapp.com",
      databaseURL:        "https://airsistemasweb-b7a76.firebaseio.com",
      projectId:          "airsistemasweb-b7a76",
      storageBucket:      "airsistemasweb-b7a76.appspot.com",
      messagingSenderId:  "1058403144226"
    };
    firebase.initializeApp(config);
    firebase.auth().onAuthStateChanged((user) => {
        if (!user) {
            console.log("not login");
            this.rootPage = LoginPage;
        } else {
            console.log("login");
            this.rootPage = HomePage;
        }
    });
  }
}

