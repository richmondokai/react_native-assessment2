import {AppRegistry} from 'react-native';
import App from './App';
import AppWrapper from './AppWrapper';
import TestApp from './TestApp';
import {name as appName} from './app.json';

// Use AppWrapper to provide ThemeContext
AppRegistry.registerComponent(appName, () => AppWrapper);
