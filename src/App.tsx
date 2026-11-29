import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'

import {
  QueryClientProvider,
  RouterProvider,
  SnackbarProvider,
  ThemeProvider,
} from 'providers'

function App() {
  return (
    <ThemeProvider>
      <SnackbarProvider>
        <QueryClientProvider>
          <RouterProvider />
        </QueryClientProvider>
      </SnackbarProvider>
    </ThemeProvider>
  )
}

export default App
