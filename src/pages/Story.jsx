import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Container, Grid2 as Grid, Link, Stack, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import RichText from '../components/RichText';
import { useLang } from '../i18n';

function Credit({ image }) {
  const { t } = useLang();
  // "Photo by {author} on {source}" with both names as links, in any word order
  const parts = t('story.photoBy').split(/(\{author\}|\{source\})/);
  return (
    <Typography component="figcaption" variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
      {parts.map((p, i) => {
        if (p === '{author}') return <Link key={i} href={image.authorUrl} target="_blank" rel="noopener" color="inherit">{image.author}</Link>;
        if (p === '{source}') return <Link key={i} href={image.sourceUrl} target="_blank" rel="noopener" color="inherit">Unsplash</Link>;
        return p;
      })}
    </Typography>
  );
}

const Rich = RichText;

function GalleryCard({ item }) {
  const frame = { m: 0, display: 'flex', flexDirection: 'column', bgcolor: '#fff', border: '1px solid rgba(0,0,0,0.12)', borderRadius: 1, overflow: 'hidden' };
  // Text-only card (no photo): a plain box with a teal accent instead of a figure
  if (!item.image) {
    return (
      <Box sx={{ ...frame, borderTop: '4px solid', borderTopColor: 'primary.main' }}>
        <Typography color="text.secondary" sx={{ p: 2.5, lineHeight: 1.65 }}>
          <Rich text={item.text} />
        </Typography>
      </Box>
    );
  }
  return (
    <Box component="figure" sx={frame}>
      <Box component="img" src={item.image} alt={item.alt} loading="lazy" sx={{ width: '100%', height: 'auto', display: 'block' }} />
      <Typography component="figcaption" color="text.secondary" sx={{ p: 2.5, lineHeight: 1.65 }}>
        <Rich text={item.text} />
        {item.note && (
          // Small print under the caption, e.g. why faces are blurred
          <Typography component="span" variant="caption" sx={{ display: 'block', mt: 1, fontStyle: 'italic' }}>
            {item.note}
          </Typography>
        )}
      </Typography>
    </Box>
  );
}

/** Vertical, place-based personal timeline. */
function PathTimeline({ steps }) {
  return (
    <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, position: 'relative' }}>
      {steps.map((s, i) => {
        const last = i === steps.length - 1;
        return (
          <Box component="li" key={s.place} sx={{ position: 'relative', pl: 5, pb: last ? 0 : 5 }}>
            {/* connector + dot */}
            {!last && (
              <Box sx={{ position: 'absolute', left: 9, top: 22, bottom: 0, width: 2, bgcolor: 'rgba(42,140,130,0.25)' }} />
            )}
            <Box
              sx={{
                position: 'absolute', left: 0, top: 4, width: 20, height: 20, borderRadius: '50%',
                bgcolor: last ? 'primary.main' : 'background.default', border: '3px solid', borderColor: 'primary.main',
              }}
            />
            {/* Text beside the photo on tablet/desktop, stacked on phones */}
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 2, sm: 3 }} alignItems="flex-start">
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="overline" color="primary" sx={{ textTransform: 'none', letterSpacing: '0.01em', lineHeight: 1.4, display: 'block' }}>{s.when}</Typography>
              <Typography variant="h5" component="h2" sx={{ mb: 1 }}>{s.place}</Typography>
              <Typography color="text.secondary" sx={{ lineHeight: 1.75 }}><Rich text={s.text} /></Typography>
            </Box>
            {s.image && (
              <Box
                component="figure"
                sx={{ m: 0, flexShrink: 0, width: s.image.portrait ? { xs: 140, sm: 150 } : { xs: 240, sm: 220 } }}
              >
                {/* Uncropped, in the photo's own orientation, so the subject stays fully visible */}
                <Box
                  component="img"
                  src={s.image.src}
                  alt={s.image.alt}
                  loading="lazy"
                  sx={{ width: '100%', height: 'auto', borderRadius: 1, display: 'block' }}
                />
                <Credit image={s.image} />
              </Box>
            )}
            </Stack>
          </Box>
        );
      })}
    </Box>
  );
}


export default function Story() {
  const { t, c } = useLang();
  const { story } = c;
  const { facts } = story;
  return (
    <Box sx={{ py: { xs: 6, md: 10 } }}>
      {/* Single column, kept to a comfortable reading width */}
      <Container maxWidth="md">
          <Typography variant="h2" component="h1" sx={{ mb: 1.5 }}>
            {t('story.title')}
          </Typography>
          <Typography variant="h5" component="p" color="primary" sx={{ mb: 3 }}>
            {t('story.vision')}
          </Typography>
          <Typography variant="h6" component="p" color="text.secondary" sx={{ fontWeight: 400, mb: 6, whiteSpace: 'pre-line' }}>
            {story.intro}
          </Typography>

          <PathTimeline steps={story.path} />

          <Button component={RouterLink} to="/projects" variant="contained" size="large" endIcon={<ArrowForwardIcon />} sx={{ mt: 5 }}>
            {t('story.seeProjects')}
          </Button>

      </Container>

      {/* Random facts: wider, so the photo cards fit in one row */}
      <Container maxWidth="lg">
          <Typography variant="h4" component="h2" sx={{ mt: 10, mb: 3, textAlign: 'center' }}>{facts.title}</Typography>
          {/* Photo gallery of facts */}
          <Grid container spacing={2.5} alignItems="flex-start">
            {facts.gallery.map((g) => (
              <Grid key={g.image || g.text} size={{ xs: 12, sm: 6, md: 3 }}>
                <GalleryCard item={g} />
              </Grid>
            ))}
          </Grid>
      </Container>
    </Box>
  );
}
