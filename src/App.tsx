import { MagicContainer } from './components/layout/MagicContainer';
import { HeroSection } from './components/sections/HeroSection';
import { Footer } from './components/layout/Footer';
import { PipelineSteps } from './components/sections/PipelineSteps';
import { MagicToast } from './components/ui/MagicToast';
import { useToast } from './hooks/useToast';
import { WarningSection } from './components/sections/WarningSection';
import { PortkeyTools } from './components/sections/PortkeyTools';

function App() {
  const { toastMessage, showToast } = useToast();

  const handleCopySuccess = () => {
    showToast("📜 마법의 주문이 양피지에 복사되었습니다!");
  };

  return (
    <>
      <MagicContainer>
        <HeroSection />
        <PipelineSteps onCopySuccess={handleCopySuccess} />
        <WarningSection />
        <PortkeyTools />
        <Footer />
      </MagicContainer>
      <MagicToast message={toastMessage} />
    </>
  );
}

export default App;
