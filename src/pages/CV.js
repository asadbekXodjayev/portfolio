import React, { useEffect } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import { config } from '../data/config';
import { cvProfile, cvJobs, cvOpenSource, cvEducation, cvSkills } from '../data/cv';
import { setDocTitle } from '../utils/helpers';

// Print as a plain one-column document: drop the site chrome and the pixel decoration.
const PrintStyles = createGlobalStyle`
  @media print {
    @page { size: A4; margin: 14mm; }
    html, body { background: #fff !important; }
    body, body * { box-shadow: none !important; background: transparent !important; color: #111 !important; border-color: #999 !important; text-shadow: none !important; }
    body { background-image: none !important; }
    header, footer, canvas, button, [data-noprint] { display: none !important; }
    main, #root > * { padding: 0 !important; }
    a { color: inherit; text-decoration: none; }
    [data-cv] { gap: 12px !important; max-width: none !important; }
    [data-cv] p, [data-cv] li, [data-cv] dd, [data-cv] dt, [data-cv] small { font-size: 11.5px !important; line-height: 1.4 !important; }
    [data-cv] time, [data-cv] .tech { font-size: 10.5px !important; }
    [data-cv] h3 { font-size: 13.5px !important; }
    [data-cv] h2 { font-size: 13px !important; text-transform: uppercase; letter-spacing: 0.04em; }
    [data-cv] > div:first-child h2 { font-size: 22px !important; text-transform: none; letter-spacing: 0; }
    [data-cv] section { grid-template-columns: 105px minmax(0, 1fr) !important; gap: 12px !important; }
    [data-cv] ol { gap: 12px !important; }
    [data-cv] dl { grid-template-columns: 95px 1fr !important; gap: 4px 10px !important; }
    [data-cv] ul { gap: 3px !important; }
  }
`;

const Sheet = styled.article`
  display: grid;
  gap: ${({ theme }) => theme.space(8)};
  max-width: 880px;
`;

const Top = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
`;

const Contact = styled.ul`
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 4px 18px;
  font-family: ${({ theme }) => theme.fonts.ui};
  font-size: 15px;
  color: ${({ theme }) => theme.colors.textMuted};
  a { text-underline-offset: 3px; }
`;

const Summary = styled.p`
  font-size: 19px;
  line-height: 1.65;
`;

const Block = styled.section`
  display: grid;
  grid-template-columns: 170px minmax(0, 1fr);
  gap: ${({ theme }) => theme.space(6)};
  @media (max-width: 720px) { grid-template-columns: 1fr; gap: ${({ theme }) => theme.space(3)}; }
  break-inside: avoid-page;
`;

const Label = styled.h2`
  font-size: 22px;
  align-self: start;
`;

const Jobs = styled.ol`
  list-style: none;
  display: grid;
  gap: ${({ theme }) => theme.space(7)};
`;

const Job = styled.li`
  break-inside: avoid;
  .head { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 16px; }
  h3 { font-size: 20px; }
  time { font-family: ${({ theme }) => theme.fonts.mono}; font-size: 13px; color: ${({ theme }) => theme.colors.textMuted}; padding-top: 5px; }
  .org { font-family: ${({ theme }) => theme.fonts.ui}; font-size: 15px; color: ${({ theme }) => theme.colors.textMuted}; margin: 2px 0 10px; }
  ul { padding-left: 20px; display: grid; gap: 6px; font-size: 17px; line-height: 1.55; }
  .tech { margin-top: 10px; font-family: ${({ theme }) => theme.fonts.mono}; font-size: 12.5px; color: ${({ theme }) => theme.colors.textMuted}; }
`;

const Rows = styled.dl`
  display: grid;
  grid-template-columns: 130px 1fr;
  gap: 8px 16px;
  font-size: 17px;
  dt { font-family: ${({ theme }) => theme.fonts.ui}; font-size: 15px; font-weight: 600; }
  dd { color: ${({ theme }) => theme.colors.text}; }
  dd small { display: block; color: ${({ theme }) => theme.colors.textMuted}; font-size: 15px; }
  @media (max-width: 560px) { grid-template-columns: 1fr; gap: 2px; dd { margin-bottom: 8px; } }
`;

const Actions = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;

const CV = () => {
  useEffect(() => setDocTitle('cv'), []);
  return (
    <>
      <PrintStyles />
      <PageHeader title="CV" lede="Work experience, open-source contributions, education and skills." />
      <Sheet data-cv>
        <Top>
          <div>
            <h2 style={{ fontSize: 30 }}>{cvProfile.name}</h2>
            <p style={{ fontSize: 19 }}>{cvProfile.title}</p>
          </div>
          <Actions data-noprint>
            <Button type="button" onClick={() => window.print()}>
              Print / save as PDF
            </Button>
            <Button as="a" $ghost href="/Asadbek_Xodjayev_Work_CV.pdf" download>
              Download PDF
            </Button>
          </Actions>
        </Top>

        <Contact aria-label="Contact">
          <li>{cvProfile.location}</li>
          <li><a href={`mailto:${config.academicEmail}`}>{config.academicEmail}</a></li>
          <li><a href={config.socials.github}>github.com/{config.handle}</a></li>
          <li><a href={config.socials.linkedin}>LinkedIn</a></li>
          <li><a href={config.socials.telegram}>Telegram</a></li>
          <li><a href="https://xodjayev.uz">xodjayev.uz</a></li>
        </Contact>

        <Summary>{cvProfile.summary}</Summary>

        <Block>
          <Label>Experience</Label>
          <Jobs>
            {cvJobs.map((j) => (
              <Job key={j.role + j.org}>
                <div className="head">
                  <h3>{j.role}</h3>
                  <time>{j.period}</time>
                </div>
                <p className="org">{j.org}</p>
                <ul>
                  {j.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <p className="tech">{j.tech.join(' · ')}</p>
              </Job>
            ))}
          </Jobs>
        </Block>

        <Block>
          <Label>Open source</Label>
          <Rows>
            {cvOpenSource.map((o) => (
              <React.Fragment key={o.label}>
                <dt>Merged</dt>
                <dd>
                  <a href={o.url}>{o.label}</a>
                  <small>{o.text}</small>
                </dd>
              </React.Fragment>
            ))}
          </Rows>
        </Block>

        <Block>
          <Label>Education</Label>
          <Rows>
            <dt>{cvEducation.period}</dt>
            <dd>
              {cvEducation.school}
              <small>{cvEducation.degree}</small>
              <small>{cvEducation.note}</small>
            </dd>
          </Rows>
        </Block>

        <Block>
          <Label>Skills</Label>
          <Rows>
            {cvSkills.map((s) => (
              <React.Fragment key={s.k}>
                <dt>{s.k}</dt>
                <dd>{s.v}</dd>
              </React.Fragment>
            ))}
          </Rows>
        </Block>
      </Sheet>
    </>
  );
};

CV.displayName = 'CVPage';
export default CV;
