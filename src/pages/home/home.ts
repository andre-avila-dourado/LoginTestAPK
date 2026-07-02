import { Component } from '@angular/core';
import { NavController } from 'ionic-angular';
import { AuthdataProvider } from '../../providers/authdata/authdata';
import { LoginPage } from '../login/login';

@Component({
  selector: 'page-home',
  templateUrl: 'home.html'
})

export class HomePage {

  constructor(
    public navCtrl: NavController, 
    public authData: AuthdataProvider
    ) {
  }

  logOut() {
    this.authData.logoutUser().then(() => {
        this.navCtrl.setRoot(LoginPage);
    });
  }

}
