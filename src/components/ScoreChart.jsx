import { Box, Stack, Typography } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useLang } from '../i18n';

// Site palette: teal for favourable scores, light teal for moderate, amber for a clear concern
const LEVELS = {
  high: { bar: '#1f6f67', text: 'text.primary' },
  mid: { bar: 'rgba(31,111,103,0.35)', text: 'text.primary' },
  concern: { bar: '#c2410c', text: '#a3360a' },
};

function Rows({ items, max, lang, compact }) {
  return (
    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 1 }}>
      {items.map((it) => {
        const lv = LEVELS[it.level] || LEVELS.high;
        const num = (n) => n.toLocaleString(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        const value = num(it.value);
        return (
          <Box
            component="li"
            key={it.label}
            sx={{
              display: 'grid', alignItems: 'center', columnGap: 2, rowGap: 0.5,
              gridTemplateColumns: compact ? '1fr' : { xs: '1fr', sm: 'minmax(170px, 250px) 1fr' },
            }}
          >
            <Typography variant="body2" sx={{ color: lv.text, fontWeight: it.level === 'concern' ? 700 : 400 }}>
              {it.label}
              {it.sd != null && (
                <Box component="span" sx={{ color: 'text.secondary' }}> · SD {num(it.sd)}{it.md != null ? ` · Md ${it.md}` : ''}</Box>
              )}
              {it.desc && (
                // What the item asks, set in italics like other scale items on the site
                <Box component="span" sx={{ display: 'block', color: 'text.secondary', fontStyle: 'italic', fontWeight: 400, fontSize: '0.8125rem', lineHeight: 1.45, mt: 0.25 }}>
                  {it.desc}
                </Box>
              )}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, minWidth: 0 }}>
              <Box aria-hidden sx={{ flex: `0 0 ${(it.value / (it.max || max)) * (compact ? 80 : 75)}%`, height: compact ? 14 : 20, borderRadius: '4px', bgcolor: lv.bar }} />
              <Typography variant="body2" sx={{ fontWeight: 700, color: lv.text, whiteSpace: 'nowrap' }}>
                {value}{it.note ? ` · ${it.note}` : ''}
              </Typography>
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}

/** Horizontal bar chart of mean scores on a fixed scale (e.g. 1–7), optionally grouped. */
export default function ScoreChart({ data, compact = false }) {
  const { lang } = useLang();
  const max = data.max || 7;
  const fmt = (n) => n.toLocaleString(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const groups = data.groups || [{ items: data.items }];
  return (
    <Box component="figure" sx={{ m: 0, p: { xs: 2, md: 3 }, borderRadius: 1, border: '1px solid rgba(0,0,0,0.08)', bgcolor: '#fff' }}>
      <Typography sx={{ fontWeight: 700, mb: data.subtitle ? 0.5 : 2 }}>{data.title}</Typography>
      {data.subtitle && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.6 }}>{data.subtitle}</Typography>
      )}
      <Box sx={{ display: 'grid', gap: data.collapsible ? 1 : 3 }}>
        {groups.map((g, k) => data.collapsible && g.title ? (
          // Each scale opens on demand (native details/summary: keyboard and screen-reader friendly)
          <Box
            component="details"
            key={g.title}
            sx={{
              borderTop: k ? '1px solid rgba(0,0,0,0.08)' : 'none', pt: k ? 1 : 0,
              '&[open] .chev': { transform: 'rotate(180deg)' },
              '& > summary::-webkit-details-marker': { display: 'none' },
            }}
          >
            <Box
              component="summary"
              sx={{
                listStyle: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 1, py: 0.75,
                color: 'primary.main', borderRadius: 0.5,
                '&:hover': { bgcolor: 'rgba(31,111,103,0.06)' },
              }}
            >
              <Typography variant="overline" component="span" sx={{ textTransform: 'none', letterSpacing: '0.01em', lineHeight: 1.6, flex: 1 }}>{g.title}</Typography>
              {g.score != null && (
                // Overall scale score and its standard deviation
                <Typography variant="body2" component="span" sx={{ fontWeight: 700, color: 'text.primary', whiteSpace: 'nowrap' }}>
                  M = {g.score.toLocaleString(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  {g.sd != null && (
                    <Box component="span" sx={{ fontWeight: 400, color: 'text.secondary' }}>
                      {' · SD = '}{g.sd.toLocaleString(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </Box>
                  )}
                </Typography>
              )}
              <ExpandMoreIcon className="chev" fontSize="small" sx={{ transition: 'transform .2s' }} />
            </Box>
            <Box sx={{ pt: 1, pb: 1.5 }}>
              {g.note && (
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>{g.note}</Typography>
              )}
              <Rows items={g.items} max={g.max || max} lang={lang} compact={compact} />
              {/* Subscales shown inside their parent scale, e.g. UEQ-S pragmatic and hedonic quality */}
              {g.subgroups?.map((sg) => (
                <Box key={sg.title} sx={{ mt: 2.5, pl: 1.5, borderLeft: '2px solid rgba(31,111,103,0.2)' }}>
                  <Stack direction="row" alignItems="baseline" spacing={1} sx={{ mb: 1 }}>
                    <Typography variant="body2" component="h5" sx={{ fontWeight: 700, color: 'primary.main', flex: 1 }}>{sg.title}</Typography>
                    {sg.score != null && (
                      <Typography variant="body2" component="span" sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}>
                        M = {fmt(sg.score)}
                        {sg.sd != null && <Box component="span" sx={{ fontWeight: 400, color: 'text.secondary' }}>{' · SD = '}{fmt(sg.sd)}</Box>}
                      </Typography>
                    )}
                  </Stack>
                  <Rows items={sg.items} max={sg.max || g.max || max} lang={lang} compact={compact} />
                </Box>
              ))}
            </Box>
          </Box>
        ) : (
          <Box key={g.title || k}>
            {g.title && (
              <Typography variant="overline" color="primary" component="h4" sx={{ textTransform: 'none', letterSpacing: '0.01em', display: 'block', lineHeight: 1.6, mb: 1 }}>
                {g.title}
              </Typography>
            )}
            <Rows items={g.items} max={g.max || max} lang={lang} compact={compact} />
          </Box>
        ))}
      </Box>
      {data.caption && (
        <Typography component="figcaption" variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2.5 }}>
          {data.caption}
        </Typography>
      )}
    </Box>
  );
}
