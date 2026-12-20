import { useState } from 'react';
import { Box, Button, Container, IconButton, Link, Stack, TextField, Typography } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import { useLang } from '../i18n';

export default function Footer() {
  const { t, c } = useLang();
  const { profile } = c;
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  // No server: the message opens in the visitor's email app, ready to send
  const send = (e) => {
    e.preventDefault();
    const subject = t('footer.formSubject').replace('{name}', name.trim());
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  };

  return (
    <Box component="footer" sx={{ borderTop: '1px solid rgba(0,0,0,0.06)', py: 5, mt: 10 }}>
      <Container maxWidth="lg">
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={{ xs: 4, md: 6 }} justifyContent="space-between">
          <Box>
            <Typography variant="h6" component="h2" sx={{ fontWeight: 600 }}>{t('footer.connect')}</Typography>
            <Stack direction="row" spacing={0.5} sx={{ ml: -1, my: 0.5 }}>
              <IconButton href={`mailto:${profile.email}`} aria-label={t('footer.email')}>
                <EmailOutlinedIcon />
              </IconButton>
              <IconButton href={profile.linkedin} target="_blank" rel="noopener" aria-label={t('footer.linkedin')}>
                <LinkedInIcon />
              </IconButton>
            </Stack>
            <Link href={`mailto:${profile.email}`} color="text.secondary" underline="hover">
              {profile.email}
            </Link>
          </Box>

          {/* Message box */}
          <Box component="form" onSubmit={send} aria-labelledby="footer-form-title" sx={{ width: '100%', maxWidth: { md: 460 } }}>
            <Typography id="footer-form-title" variant="subtitle1" component="h2" sx={{ fontWeight: 600, mb: 1.5 }}>{t('footer.formTitle')}</Typography>
            <Stack spacing={1.5}>
              <TextField label={t('footer.formName')} value={name} onChange={(e) => setName(e.target.value)} size="small" required fullWidth autoComplete="name" />
              <TextField label={t('footer.formMessage')} value={message} onChange={(e) => setMessage(e.target.value)} size="small" required fullWidth multiline minRows={3} />
              <Stack direction="row" spacing={2} alignItems="center">
                <Button type="submit" variant="contained" endIcon={<SendOutlinedIcon />}>{t('footer.formSend')}</Button>
                <Typography variant="caption" color="text.secondary">{t('footer.formHint')}</Typography>
              </Stack>
            </Stack>
          </Box>
        </Stack>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 4 }}>
          © {new Date().getFullYear()} {profile.name}. {t('footer.rights')}
        </Typography>
        <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 0.5, maxWidth: 'none' }}>{t('footer.copyright')}</Typography>
      </Container>
    </Box>
  );
}
