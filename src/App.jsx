import { RouterProvider } from 'react-router-dom';
import './index.css';

// routing
import router from 'routes';

// project imports
import NavigationScroll from 'layout/NavigationScroll';

import ThemeCustomization from 'themes';
import GlobalSnackbar from './ui-component/dialog-box/GlobalSnackbar';

// auth provider

// ==============================|| APP ||============================== //

export default function App() {
  return (
    <>
      <ThemeCustomization>
        <NavigationScroll>
          <>
            <RouterProvider router={router} />
          </>
        </NavigationScroll>
      </ThemeCustomization>
      <GlobalSnackbar />
    </>
  );
}
