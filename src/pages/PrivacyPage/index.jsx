import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Header } from "../../components/header";
import * as S from "./styled";
import ad1Image from "../../../src/assets/images/ad-1.png";
import {StyledAddOfficeContainer, StyledTextInfoContainer} from "./styled";

export const PrivacyPage = () => {

    return (

<>
    <main>


        <S.StyledContainer>
            <S.StyledTextInfoContainer>
                <S.StyledH1>Политика конфиденциальности</S.StyledH1>
                <S.StyledP>Последнее обновление 16/16/2021</S.StyledP>
                <S.StyledH2>Положение о конфиденциальности:</S.StyledH2>
                <S.StyledP>Мы уделяем большое внимание конфиденциальности ваших даннных. Конечно, это расхожая фраза в подобных документах,
                    но мы действительно серьезно относимся к безопасности. Пользуясь услугами Бронируй и Играй, вы оказываете нам доверие, и мы это ценим.
                    Мы прилагаем все усилия, чтобы сохранить ваши личные данные в безопасности.</S.StyledP>
            </S.StyledTextInfoContainer>

        </S.StyledContainer>

    </main>
</>


    );
};