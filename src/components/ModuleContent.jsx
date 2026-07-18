import React from 'react';
import { ExternalLink } from 'lucide-react';
import ContentHeader from './ContentHeader';
import HeroImage from './HeroImage';
import KeyTakeaways from './KeyTakeaways';
import ContextSplit from './ContextSplit';
import Timeline from './Timeline';
import HarmTabs from './HarmTabs';
import ConclusionBox from './ConclusionBox';
import GameTeaser from './GameTeaser';
import {
  ContentSection,
  SectionTitle,
  Paragraph,
  HighlightBox,
  LabeledList
} from './ContentSection';
import FooterNavigation from './FooterNavigation';

const ModuleContent = ({ module, moduleData, prevModule, nextModule, onNavigate }) => {
  const renderContent = () => {
    switch (module.id) {

      case 'module-1':
        return (
          <>
            <ContentSection>
              <SectionTitle>Tham nhũng là gì?</SectionTitle>
              <Paragraph>{moduleData.content.definition}</Paragraph>
            </ContentSection>

            <ContentSection>
              <SectionTitle>3 đặc điểm nhận diện</SectionTitle>
              <LabeledList items={moduleData.content.traits} />
            </ContentSection>

            <ContentSection>
              <SectionTitle>Tham nhũng và Tiêu cực</SectionTitle>
              <HighlightBox title="⚖ Phân biệt" type="info">
                {moduleData.content.distinction}
              </HighlightBox>
            </ContentSection>
          </>
        );

      case 'module-2':
        return (
          <>
            <ContentSection>
              <Paragraph>{moduleData.content.intro}</Paragraph>
              <ContextSplit before={moduleData.content.before} after={moduleData.content.after} />
            </ContentSection>
          </>
        );

      case 'module-3':
        return (
          <>
            <ContentSection>
              <Paragraph>{moduleData.content.intro}</Paragraph>
              <Timeline events={moduleData.content.events} />
            </ContentSection>
          </>
        );

      case 'module-4':
        return (
          <>
            <ContentSection>
              <Paragraph>{moduleData.content.intro}</Paragraph>
              <LabeledList items={moduleData.content.causes} />
            </ContentSection>
          </>
        );

      case 'module-5':
        return (
          <>
            <ContentSection>
              <Paragraph>{moduleData.content.intro}</Paragraph>
              <HarmTabs tabs={moduleData.content.tabs} />
            </ContentSection>
            <ContentSection>
              <SectionTitle>Củng cố kiến thức</SectionTitle>
              <GameTeaser />
            </ContentSection>
          </>
        );

      case 'module-end':
        return (
          <ContentSection>
            <ConclusionBox
              quote={moduleData.content.quote}
              cite={moduleData.content.cite}
              text={moduleData.content.text}
              principle={moduleData.content.principle}
            />
          </ContentSection>
        );

      case 'module-ai':
        return (
          <>
            <ContentSection>
              <SectionTitle>Công cụ AI được sử dụng</SectionTitle>
              <Paragraph>{moduleData.content.introduction}</Paragraph>
              <div className="ai-tool-grid">
                {moduleData.content.tools.map((tool) => (
                  <div key={tool.name} className="ai-tool-card">
                    <span className="ai-tool-card__name">{tool.name}</span>
                    <p className="ai-tool-card__desc">{tool.description}</p>
                    {tool.promptLink && (
                      <a
                        href={tool.promptLink}
                        className="ai-tool-card__link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Xem thêm <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </ContentSection>

            <ContentSection>
              <SectionTitle>Nguồn tham khảo</SectionTitle>
              <ul className="ref-list">
                {moduleData.content.references.map((ref, i) => (
                  <li key={i} className="ref-item">
                    <span className="ref-item__title">{ref.title}</span>
                    {ref.link && (
                      <a
                        href={ref.link}
                        className="ref-item__link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink size={13} /> Xem
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </ContentSection>

            <ContentSection>
              <SectionTitle>Cam kết</SectionTitle>
              <HighlightBox title="✓ Cam kết" type="success">
                {moduleData.content.teamCommitment}
              </HighlightBox>
            </ContentSection>
          </>
        );

      default:
        return (
          <ContentSection>
            <SectionTitle>Nội dung đang được cập nhật</SectionTitle>
            <Paragraph>Phần nội dung này đang được biên soạn. Vui lòng quay lại sau.</Paragraph>
          </ContentSection>
        );
    }
  };

  return (
    <div className="main-content">
      <div className="main-content__inner">
        <ContentHeader
          category={moduleData.category}
          title={moduleData.title}
          readingTime={moduleData.readingTime}
          lastUpdated={moduleData.lastUpdated}
        />

        {moduleData.heroImage && (
          <HeroImage src={moduleData.heroImage} alt={moduleData.heroAlt} />
        )}

        <KeyTakeaways takeaways={moduleData.takeaways} />

        {renderContent()}

        <FooterNavigation
          prevModule={prevModule}
          nextModule={nextModule}
          onNavigate={onNavigate}
        />
      </div>
    </div>
  );
};

export default ModuleContent;
