import { useEffect, useState } from 'react';
import { Link as RouterLink, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { Box, Button, Chip, Container, Grid2 as Grid, Link, Paper, Stack, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined';
import { visuallyHidden } from '@mui/utils';
import ProjectTimeline from '../components/ProjectTimeline';
import RichText from '../components/RichText';
import ScoreChart from '../components/ScoreChart';
import { useLang } from '../i18n';

const phaseId = (i) => `phase-${i + 1}`;

function scrollToPhase(i) {
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(phaseId(i))?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

function Figure({ src, alt }) {
  return (
    <Box
      component="img"
      src={src}
      alt={alt}
      loading="lazy"
      sx={{ width: '100%', height: 'auto', display: 'block', borderRadius: 1, border: '1px solid rgba(0,0,0,0.08)', bgcolor: '#fff' }}
    />
  );
}

/** Tracks which phase section is currently in view. */
function useActivePhase(count) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const els = Array.from({ length: count }, (_, i) => document.getElementById(phaseId(i))).filter(Boolean);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.index));
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [count]);
  return active;
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const { t, c } = useLang();
  const { projects } = c;
  const p = projects.find((x) => x.slug === slug);
  const active = useActivePhase(p ? p.process.length : 0);

  // Deep link from the project card: /projects/<slug>?step=<i>
  useEffect(() => {
    const step = params.get('step');
    if (step == null) return;
    const t = setTimeout(() => scrollToPhase(Number(step)), 150);
    return () => clearTimeout(t);
  }, [params]);

  if (!p) return <Navigate to="/projects" replace />;

  return (
    <Box>
      {/* Header */}
      <Box
        sx={{
          bgcolor: 'primary.main', color: '#fff', pt: { xs: 5, md: 8 }, pb: { xs: 6, md: 8 },
          // White focus ring on the teal header so it stays visible
          '& .Mui-focusVisible, & :focus-visible': { outlineColor: '#fff' },
        }}
      >
        <Container maxWidth="lg">
          <Button component={RouterLink} to="/projects" startIcon={<ArrowBackIcon />} sx={{ color: 'inherit', mb: 3, ml: -1 }}>
            {t('detail.back')}
          </Button>
          <Typography variant="h1" sx={{ fontSize: { xs: '2.5rem', md: '4rem' } }}>{p.title}{p.emoji && <span aria-hidden="true"> {p.emoji}</span>}</Typography>
          <Typography variant="h5" component="p" sx={{ mt: 1, fontWeight: 400, opacity: 0.9 }}>{p.subtitle}</Typography>
          {/* Tags, white outline on the teal banner */}
          <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mt: 2.5 }}>
            {p.tags.map((tag) => (
              <Chip key={tag} label={tag} variant="outlined" sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.6)' }} />
            ))}
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 3, opacity: 0.9 }}>
            <PlaceOutlinedIcon fontSize="small" />
            <Typography sx={{ maxWidth: 'none' }}>
              {p.organisationUrl ? (
                <Link href={p.organisationUrl} target="_blank" rel="noopener" color="inherit" sx={{ textDecorationColor: 'rgba(255,255,255,0.6)' }}>
                  {p.organisation}
                </Link>
              ) : p.organisation}
              {p.location ? ` · ${p.location}` : ''}
            </Typography>
          </Stack>
          {p.implementation && (
            <Button
              href={p.implementation.url}
              target="_blank"
              rel="noopener"
              variant="outlined"
              endIcon={<OpenInNewIcon />}
              sx={{ mt: 3, color: '#fff', borderColor: 'rgba(255,255,255,0.6)', '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.1)' } }}
            >
              {t('card.implemented', { label: p.implementation.label })}
            </Button>
          )}
        </Container>
      </Box>

      {/* Timeline overview */}
      <Container maxWidth="lg">
        <Paper
          sx={{
            mt: { xs: -3, md: -4 },
            p: { xs: 2.5, md: 4 },
            border: '1px solid rgba(0,0,0,0.08)',
            boxShadow: '0 12px 32px rgba(0,0,0,0.08)',
            position: 'relative',
          }}
        >
          <Typography variant="overline" color="primary" sx={{ textTransform: 'none', letterSpacing: '0.01em', display: 'block', mb: 2 }}>
            {t('detail.timeline', { n: p.process.filter((s) => !s.continues).length })}
          </Typography>
          <ProjectTimeline steps={p.process.filter((s) => !s.continues)} active={active} onSelect={scrollToPhase} />
        </Paper>
      </Container>

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        {/* Background */}
        <Typography variant="h4" component="h2" sx={{ mb: 3 }}>{t('detail.background')}</Typography>
        <Grid container spacing={3}>
          {p.background.map((b) => (
            <Grid key={b.label} size={{ xs: 12, md: 4 }}>
              <Paper sx={{ p: 3, height: '100%', border: '1px solid rgba(0,0,0,0.08)' }}>
                <Typography variant="overline" color="primary">{b.label}</Typography>
                <Typography sx={{ mt: 1 }}><RichText text={b.text} /></Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
        {p.funding && (
          <Stack direction="row" spacing={1.25} alignItems="flex-start" sx={{ mt: 3, color: 'text.secondary' }}>
            <AccountBalanceOutlinedIcon fontSize="small" sx={{ mt: '2px' }} />
            <Typography variant="body2" sx={{ lineHeight: 1.6, maxWidth: 'none' }}>
              {p.funding.before}
              <Link href={p.funding.url} target="_blank" rel="noopener">{p.funding.linkText}</Link>
              {p.funding.after}
            </Typography>
          </Stack>
        )}

        {/* Phases in detail */}
        <Typography variant="h4" component="h2" sx={{ mt: 10, mb: 2 }}>{t('detail.phases')}</Typography>
        {p.confidential && (
          <Stack direction="row" spacing={1} alignItems="center" sx={{ color: 'text.secondary' }}>
            <LockOutlinedIcon fontSize="small" />
            <Typography variant="body2">{t('detail.confidential')}</Typography>
          </Stack>
        )}
        <Stack spacing={{ xs: 8, md: 10 }} sx={{ mt: 4 }}>
          {p.process.map((step, i) => {
            // Phase shown together with the previous one (see pairNext)
            if (p.process[i - 1]?.pairNext) return null;
            // Timeline position: a phase that continues the previous one shares its number
            const nums = p.process.reduce((a, s) => [...a, (a.length ? a[a.length - 1] : -1) + (s.continues ? 0 : 1)], []);
            const phaseText = (step, i) => (
              <Box>
                {step.period && (
                  <Typography variant="overline" color="text.secondary" sx={{ display: 'block', lineHeight: 1.5, mb: 1 }}>{step.period}</Typography>
                )}
                {/* A phase that continues the previous one gets a plain subheading, no number */}
                {step.continues ? (
                  <Typography variant="h6" component="h4" sx={{ mb: 1.5 }}>{step.title}</Typography>
                ) : (
                /* Phase number in a square badge, left of the heading */
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                  <Box
                    aria-hidden
                    sx={{
                      width: 44, height: 44, flexShrink: 0, borderRadius: '8px',
                      display: 'grid', placeItems: 'center',
                      bgcolor: 'primary.main', color: '#fff', fontWeight: 700, fontSize: '1.4rem', lineHeight: 1,
                    }}
                  >
                    {nums[i] + 1}
                  </Box>
                  <Typography variant="h5" component="h3">
                    <Box component="span" sx={visuallyHidden}>{nums[i] + 1}. </Box>
                    {step.title}
                  </Typography>
                </Stack>
                )}
                {step.paragraphs.map((t, k) => {
                  // Lines starting with "- " after the first line render as a bullet list
                  // ("1. ", "2. " … instead of "- " gives a numbered list)
                  const ordered = /\n\d+\. /.test(t);
                  const [head, ...bullets] = t.split(ordered ? /\n\d+\. / : '\n- ');
                  return (
                    <Box key={k} sx={{ mb: 1.5 }}>
                      <Typography color="text.secondary" sx={{ lineHeight: 1.75 }}><RichText text={head} /></Typography>
                      {bullets.length > 0 && (
                        <Box component={ordered ? 'ol' : 'ul'} sx={{ m: 0, mt: 0.75, pl: 3, color: 'text.secondary' }}>
                          {bullets.map((b, j) => {
                            // Lines starting with "  - " inside a bullet render as a nested list ("  1. " for a numbered one)
                            const subOrdered = /\n {2}\d+\. /.test(b);
                            const [lead, ...subs] = b.split(subOrdered ? /\n {2}\d+\. / : '\n  - ');
                            return (
                              <Typography key={j} component="li" sx={{ lineHeight: 1.75, mb: 0.5 }}>
                                <RichText text={lead} />
                                {subs.length > 0 && (
                                  <Box component={subOrdered ? 'ol' : 'ul'} sx={{ m: 0, mt: 0.5, pl: 3, listStyleType: subOrdered ? 'decimal' : 'circle' }}>
                                    {subs.map((x, n) => (
                                      <Typography key={n} component="li" sx={{ lineHeight: 1.75, mb: 0.25 }}><RichText text={x} /></Typography>
                                    ))}
                                  </Box>
                                )}
                              </Typography>
                            );
                          })}
                        </Box>
                      )}
                    </Box>
                  );
                })}
                {step.link && (
                  <Button href={step.link.url} target="_blank" rel="noopener" variant="outlined" endIcon={<OpenInNewIcon />} sx={{ mt: 1 }}>
                    {step.link.label}
                  </Button>
                )}
              </Box>
            );
            const text = phaseText(step, i);
            // A continuing phase sits close under the previous one and counts as it for the timeline highlight
            const sectionSx = { scrollMarginTop: { xs: 80, md: 96 }, ...(step.continues && { mt: { xs: -4, md: -5 } }) };
            // Two phases side by side with one image: image left, both texts right, next phase's figure below
            if (step.pairNext) {
              const next = p.process[i + 1];
              const right = { gridColumn: { md: 2 } };
              return (
                <Box key={step.title}>
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' }, gridTemplateRows: { md: 'auto 1fr' }, columnGap: 6, rowGap: { xs: 4, md: 6 } }}>
                    <Box id={phaseId(nums[i])} data-index={nums[i]} component="section" sx={{ ...sectionSx, ...right, gridRow: { md: 1 } }}>{text}</Box>
                    <Box sx={{ gridColumn: { md: 1 }, gridRow: { md: '1 / span 2' } }}>
                      <Box sx={{ maxWidth: step.imageMaxWidth || 'none', mx: 'auto' }}>
                        <Figure src={step.image} alt={step.imageAlt || step.title} />
                        {step.nda && (
                          <Stack direction="row" spacing={0.75} alignItems="flex-start" sx={{ mt: 1, color: 'text.secondary' }}>
                            <LockOutlinedIcon sx={{ fontSize: 16, mt: '2px' }} />
                            <Typography variant="caption">{t(step.nda === 'privacy' ? 'detail.privacy' : 'detail.nda')}</Typography>
                          </Stack>
                        )}
                      </Box>
                    </Box>
                    <Box id={phaseId(nums[i + 1])} data-index={nums[i + 1]} component="section" sx={{ ...sectionSx, ...right, gridRow: { md: 2 } }}>{phaseText(next, i + 1)}</Box>
                  </Box>
                  <Box component="figure" sx={{ m: 0, mt: 4 }}>
                    <Figure src={next.image} alt={next.imageCaption || next.imageAlt || next.title} />
                    {next.imageCaption && (
                      <Typography component="figcaption" variant="body2" color="text.secondary" sx={{ mt: 1 }}>{next.imageCaption}</Typography>
                    )}
                  </Box>
                </Box>
              );
            }
            const images = step.images || (step.image ? [step.image] : []);
            // Phase with a chart: text on the left, chart on the right (stacked on phones)
            if (step.chart && images.length === 0) {
              return (
                <Box key={step.title} id={step.continues ? undefined : phaseId(nums[i])} data-index={nums[i]} component="section" sx={sectionSx}>
                  <Grid container spacing={{ xs: 3, md: 6 }} alignItems="flex-start">
                    {/* Text stays in view while the taller chart scrolls past */}
                    <Grid size={{ xs: 12, md: 6 }} sx={{ position: { md: 'sticky' }, top: { md: 96 } }}>{text}</Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                      <Stack spacing={2}>
                        {[step.chart, step.postChart].filter(Boolean).map((c) => <ScoreChart key={c.title} data={c} compact />)}
                        {/* Optional image under the charts, with a caption */}
                        {step.bottomImage && (
                          <Box component="figure" sx={{ m: 0 }}>
                            <Figure src={step.bottomImage.src} alt={step.bottomImage.caption} />
                            <Typography component="figcaption" variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.75 }}>{step.bottomImage.caption}</Typography>
                          </Box>
                        )}
                      </Stack>
                    </Grid>
                  </Grid>
                </Box>
              );
            }
            // Two columns: text on one side, images stacked on the other (text first on phones)
            if (step.stack && (images.length > 1 || step.chart)) {
              const under = step.imagesUnderText || 0; // the first images can sit under the text instead
              const stacked = images.map((src, k) => (
                <Box key={src}>
                  <Link href={src} target="_blank" rel="noopener" sx={{ display: 'block' }}>
                    <Box
                      component="img"
                      src={src}
                      alt={step.imageCaptions?.[k] || step.imageAlts?.[k] || `${step.title} ${k + 1}`}
                      loading="lazy"
                      sx={{ width: '100%', height: 'auto', display: 'block', bgcolor: '#fff', border: '1px solid rgba(0,0,0,0.12)', borderRadius: 1 }}
                    />
                    <Box component="span" sx={visuallyHidden}>{t('a11y.newTab')}</Box>
                  </Link>
                  {step.imageCaptions?.[k] && (
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>{step.imageCaptions[k]}</Typography>
                  )}
                </Box>
              ));
              return (
                <Box key={step.title} id={phaseId(nums[i])} data-index={nums[i]} component="section" sx={sectionSx}>
                  <Grid container spacing={{ xs: 3, md: 6 }} alignItems="flex-start" direction={{ xs: 'column', md: i % 2 === 1 && !step.imagesRight ? 'row-reverse' : 'row' }}>
                    <Grid size={{ xs: 12, md: 6 }}>
                      {text}
                      {under > 0 && <Stack spacing={2} sx={{ mt: 3 }}>{stacked.slice(0, under)}</Stack>}
                      {/* Optional text that follows the figures */}
                      {step.after?.map((a, k) => (
                        <Typography key={k} color="text.secondary" sx={{ mb: 1.5, lineHeight: 1.75 }}><RichText text={a} /></Typography>
                      ))}
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                      <Stack spacing={2}>
                        {stacked.slice(under)}
                        {/* A second chart (e.g. post-task scores) sits under the first */}
                        {[step.chart, step.postChart].filter(Boolean).map((c) => <ScoreChart key={c.title} data={c} compact />)}
                      </Stack>
                      {step.nda && (
                        <Stack direction="row" spacing={0.75} alignItems="flex-start" sx={{ mt: 1, color: 'text.secondary' }}>
                          <LockOutlinedIcon sx={{ fontSize: 16, mt: '2px' }} />
                          <Typography variant="caption">{t(step.nda === 'privacy' ? 'detail.privacy' : 'detail.nda')}</Typography>
                        </Stack>
                      )}
                    </Grid>
                  </Grid>
                </Box>
              );
            }
            // Text-only phase, or wide phase with figure(s) below the text
            if (step.wide || images.length !== 1) {
              return (
                <Box key={step.title} id={phaseId(nums[i])} data-index={nums[i]} component="section" sx={sectionSx}>
                  {/* fullWidth: a text-only phase that uses the whole page width */}
                  <Box sx={step.fullWidth ? { maxWidth: 'none', '& p, & li': { maxWidth: 'none' } } : { maxWidth: 760 }}>{text}</Box>
                  {images.length === 1 && <Box sx={{ mt: 3 }}><Figure src={images[0]} alt={step.title} /></Box>}
                  {images.length > 1 && (
                    <Grid container spacing={2} sx={{ mt: 3 }}>
                      {images.map((src, k) => (
                        // Equal-size gallery; each screen opens full size in a new tab
                        <Grid key={src} size={{ xs: 12, sm: 6, md: 12 / Math.min(images.length, 3) }}>
                          <Link href={src} target="_blank" rel="noopener" sx={{ display: 'block' }}>
                            {/* Same-size frames: each screen is fitted inside, whatever its shape */}
                            <Box
                              component="img"
                              src={src}
                              alt={step.imageAlts?.[k] || `${step.title} ${k + 1}`}
                              loading="lazy"
                              sx={{
                                width: '100%', aspectRatio: '4 / 3', objectFit: 'contain', display: 'block',
                                bgcolor: '#f2f2f2', borderRadius: 1, border: '1px solid rgba(0,0,0,0.12)',
                              }}
                            />
                            <Box component="span" sx={visuallyHidden}>{t('a11y.newTab')}</Box>
                          </Link>
                        </Grid>
                      ))}
                    </Grid>
                  )}
                  {images.length > 1 && step.nda && (
                    <Stack direction="row" spacing={0.75} alignItems="flex-start" sx={{ mt: 1, color: 'text.secondary' }}>
                      <LockOutlinedIcon sx={{ fontSize: 16, mt: '2px' }} />
                      <Typography variant="caption">{t(step.nda === 'privacy' ? 'detail.privacy' : 'detail.nda')}</Typography>
                    </Stack>
                  )}
                  {/* Optional text that follows the figures */}
                  {step.after?.length > 0 && (
                    <Box sx={{ maxWidth: 760, mt: 3 }}>
                      {step.after.map((a, k) => (
                        <Typography key={k} color="text.secondary" sx={{ mb: 1.5, lineHeight: 1.75 }}><RichText text={a} /></Typography>
                      ))}
                    </Box>
                  )}
                </Box>
              );
            }
            const imageFirst = i % 2 === 1;
            return (
              <Box key={step.title} id={phaseId(nums[i])} data-index={nums[i]} component="section" sx={sectionSx}>
                <Grid container spacing={{ xs: 3, md: 6 }} alignItems="center" direction={{ xs: 'column-reverse', md: imageFirst ? 'row-reverse' : 'row' }}>
                  <Grid size={{ xs: 12, md: 6 }}>{text}</Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Box sx={{ maxWidth: step.imageMaxWidth || 'none', mx: 'auto' }}>
                      <Figure src={images[0]} alt={step.imageAlt || step.title} />
                      {step.imageCaption && (
                        <Typography component="figcaption" variant="body2" color="text.secondary" sx={{ mt: 1 }}>{step.imageCaption}</Typography>
                      )}
                      {step.nda && (
                        <Stack direction="row" spacing={0.75} alignItems="flex-start" sx={{ mt: 1, color: "text.secondary" }}>
                          <LockOutlinedIcon sx={{ fontSize: 16, mt: "2px" }} />
                          <Typography variant="caption">{t(step.nda === "privacy" ? "detail.privacy" : "detail.nda")}</Typography>
                        </Stack>
                      )}
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            );
          })}
        </Stack>

        {/* Embedded demo videos (privacy-enhanced YouTube player) */}
        {p.demos?.some((d) => d.youtubeId) && (
          <Box component="section" sx={{ mt: { xs: 6, md: 8 } }}>
            <Grid container spacing={3}>
              {p.demos.filter((d) => d.youtubeId).map((d) => (
                <Grid key={d.youtubeId} size={{ xs: 12, md: 6 }}>
                  <Box component="figure" sx={{ m: 0 }}>
                    <Box
                      sx={{
                        position: 'relative', aspectRatio: '16 / 9', borderRadius: 1, overflow: 'hidden',
                        bgcolor: '#000', border: '1px solid rgba(0,0,0,0.08)',
                      }}
                    >
                      <Box
                        component="iframe"
                        src={`https://www.youtube-nocookie.com/embed/${d.youtubeId}`}
                        title={d.title}
                        loading="lazy"
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                        sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
                      />
                    </Box>
                    <Typography component="figcaption" variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                      {d.title}. {t('detail.demoCredit')}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Closing lists (each optional) */}
        {[
          [t('detail.results'), p.results, CheckCircleOutlineIcon, false],
          [t('detail.learnings'), p.learnings, CheckCircleOutlineIcon, false],
          [t('detail.nextSteps'), p.nextSteps, null, true],
        ]
          .filter(([, items]) => items?.length)
          .map(([title, items, Icon, numbered]) => (
            <Paper key={title} sx={{ mt: 10, p: { xs: 3, md: 5 }, bgcolor: 'rgba(42,140,130,0.07)' }}>
              <Typography variant="h4" component="h2" sx={{ mb: 3 }}>{title}</Typography>
              {/* Next steps are a numbered (ordered) list; learnings keep their check icons */}
              <Stack component={numbered ? 'ol' : 'ul'} spacing={2} sx={{ listStyle: 'none', m: 0, p: 0 }}>
                {items.map((l, k) => (
                  <Stack component="li" key={l} direction="row" spacing={1.5} alignItems="flex-start" sx={{ maxWidth: 'none' }}>
                    {numbered ? (
                      <Box
                        aria-hidden
                        sx={{
                          width: 26, height: 26, flexShrink: 0, borderRadius: '6px', display: 'grid', placeItems: 'center',
                          bgcolor: 'primary.main', color: '#fff', fontWeight: 700, fontSize: '0.85rem',
                        }}
                      >
                        {k + 1}
                      </Box>
                    ) : (
                      <Icon color="primary" sx={{ mt: '2px' }} />
                    )}
                    <Typography sx={{ pt: numbered ? '1px' : 0, maxWidth: 'none' }}>
                      {numbered && p.nextStepsInProgress?.includes(k) && (
                        // Marks a step that is already under way
                        <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, mr: 1, color: 'primary.main', fontWeight: 700, verticalAlign: 'top' }}>
                          <CheckCircleOutlineIcon sx={{ fontSize: 20 }} aria-hidden />
                          {t('detail.inProgress')}:
                        </Box>
                      )}
                      <RichText text={l} />
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </Paper>
          ))}

      </Container>
    </Box>
  );
}
