import './App.css'
import { Grid, Container } from '@mui/material';
import ContactForm from './component/ContactForm';
import ContactList from './component/ContactList';

function App() {

  return (
    <Container maxWidth="md" sx={{ pt: 2, pb: 2 }}>
      <h1>연락처 앱</h1>
      <Grid container spacing={2} justifyContent='space-between'>
        <Grid size={{ xs: 12, md: 4 }}>
          <ContactForm />
        </Grid>
        <Grid size={{ xs: 12, md: 8 }} sx={{ mt: { xs: 4, md: 0 } }}>
          <ContactList />
        </Grid>
      </Grid>
    </Container>
  )
}

export default App
