import React from 'react';
import { Container, Button } from 'reactstrap';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';

export function NotFoundScreen() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <Container className="text-center mt-5">
      <h1 className="display-1 text-muted">404</h1>
      <h2 className="mb-3">{t("Training|Page Not Found")}</h2>
      <p className="text-muted mb-4">
        {t("Training|The page you are looking for does not exist.")}
      </p>
     
    </Container>
    
  );
}