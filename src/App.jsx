import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PreviewShell from './preview/PreviewShell';
import ButtonsPage from './preview/pages/ButtonsPage';
import TextInputsPage from './preview/pages/TextInputsPage';
import DateTimePage from './preview/pages/DateTimePage';
import SelectorsPage from './preview/pages/SelectorsPage';
import FormControlsPage from './preview/pages/FormControlsPage';
import LayoutPage from './preview/pages/LayoutPage';
import TablesPage from './preview/pages/TablesPage';
import FeedbackPage from './preview/pages/FeedbackPage';
import PrimitivesPage from './preview/pages/PrimitivesPage';
import FoundationPage from './preview/pages/FoundationPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PreviewShell />}>
          <Route index element={<Navigate to="/foundation" replace />} />
          <Route path="buttons" element={<ButtonsPage />} />
          <Route path="inputs" element={<TextInputsPage />} />
          <Route path="datetime" element={<DateTimePage />} />
          <Route path="selectors" element={<SelectorsPage />} />
          <Route path="form-controls" element={<FormControlsPage />} />
          <Route path="primitives" element={<PrimitivesPage />} />
          <Route path="layout" element={<LayoutPage />} />
          <Route path="tables" element={<TablesPage />} />
          <Route path="feedback" element={<FeedbackPage />} />
          <Route path="foundation" element={<FoundationPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
