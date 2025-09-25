import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';

// Import web components to register them
import '@modern-basis/components';

bootstrapApplication(AppComponent)
  .catch(err => console.error(err));