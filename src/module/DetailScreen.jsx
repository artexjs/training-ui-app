import React, { useState, useEffect } from 'react';

import { Container, Card, CardHeader, CardBody, CardFooter, Button, Row, Col, Spinner, CardText } from 'reactstrap';
import axios from 'axios';
import { DateTime, AdvancedCard, ResultCard, CopyableInput } from 'asab_webui_components';
import { useTranslation } from 'react-i18next';

import { useNavigate } from 'react-router';

export function DetailScreen(props) {
    const { t } = useTranslation();
    const { app } = props;
    const navigate = useNavigate();
    const hash = window.location.hash;
    const id = hash.split('/').pop();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        if (!id || id === 'detail') {
            setError("No valid ID provided");
            setLoading(false);
            return;
        }

        const fetchUserDetail = async () => {
            try {
                setLoading(true);
                const response = await axios.get(`https://devtest.teskalabs.com/detail/${id}`);
                setUser(response.data);
            } catch (err) {
                
                setError(t("Failed to load user details"));
            } finally {
                setLoading(false);
            }
        };

        fetchUserDetail();
    }, [id, t]);


    const goBack = () => {
        if (app && app.Router) {
            navigate('/')
        }
    };

    if (loading) return <Container className="mt-5 text-center"><Spinner color="primary" /></Container>;
    if (error) return <Container className="mt-5 text-danger"><h3>{error}</h3></Container>;

    return (
        <Container >
            <ResultCard   className="m-4 "  >
                
                <CardText tag="h3" className="m-4 fw-bold d-flex align-items-center justify-content-between text-center">

                  {t('Training|User Profile')}: {user?.username}
                    
                </CardText>
               
                    <CardText tag="div" className="mb-3">
                        <CardText tag="small" className="text-muted text-uppercase fw-bold mb-1 d-block">
                            {t('ID')}
                        </CardText>
                        <CardText tag="code" className="p-2 rounded border d-inline-block text-break ">
                           
                            <CopyableInput value={user?.id}/>
                        </CardText>
                    </CardText>

                    <CardText tag="div" className="mb-3">
                        <CardText tag="small" className="text-muted text-uppercase fw-bold mb-1 d-block">
                            <i className="bi bi-envelope me-2"></i>{t('Training|Email')}
                        </CardText>
                        <CardText tag="a" href={`mailto:${user?.email}`} className="text-decoration-none fs-5">
                            {user?.email}
                        </CardText>
                    </CardText>

                    <CardText tag="div" className="mb-3">
                        <CardText tag="small" className="text-muted text-uppercase fw-bold mb-1 d-block">
                            {t('Training|Address')}    <i className="bi bi-geo-alt me-2 text-muted"></i>
                        </CardText>
                        <CardText tag="div" className="fs-4 rounded border">
                         
                            <CopyableInput value={user?.address || ' '}/>
                            
                        </CardText>
                    </CardText>
                <hr className="my-4" />     
                <Row className="mb-4">
                    <Col  className="text-start">
                        <CardText tag="small" className="text-muted text-uppercase fw-bold mb-1 d-block">
                            {t('Training|Last Activity')}
                        </CardText>
                        <CardText tag="div" className="small">
                            <DateTime value={user?.last_sign_in} />
                        </CardText>
                    </Col>
                    <Col  className="text-end ">
                        <CardText tag="small" className="text-muted text-uppercase fw-bold mb-1 d-block">
                            {t('Training|Created At')}
                        </CardText>
                        <CardText tag="div" className="small">
                            <DateTime value={user?.created} />
                        </CardText>
                    </Col>
                </Row>
            </ResultCard>
            <AdvancedCard data={user} status="info"></AdvancedCard>
             <Button color="primary" outline onClick={goBack} className='mt-4 '>
                        <i className="bi bi-arrow-left me-2"></i>
                        {t('Training|Back to List')}
                    </Button>
        </Container>
    );
}