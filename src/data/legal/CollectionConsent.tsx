/** 개인정보 수집 및 이용 안내 원문을 표시합니다. (Displays the supplied CollectionConsent document.) */
export function CollectionConsent() {
  return (
    <>
      <p>
        <strong>
          (필수) 개인정보 수집 및 이용 안내
          <br />
          <br />
          고객님께서는 수집 및 이용에 동의하지 않으실 수 있으며 동의하지 않으실 경우, 회원가입이
          어려울 수 있습니다.
        </strong>
      </p>
      <div className="legal-table">
        <table>
          <colgroup>
            <col style={{ width: '19.71%' }} />
            <col style={{ width: '25.94%' }} />
            <col style={{ width: '27.37%' }} />
            <col style={{ width: '26.98%' }} />
          </colgroup>
          <thead>
            <tr>
              <th>
                <strong>법적 근거</strong>
              </th>
              <th>
                <strong>업무 및 수집목적</strong>
              </th>
              <th>
                <strong>수집 항목</strong>
              </th>
              <th>
                <strong>보유 및 이용기간</strong>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <p>개인정보보호법</p>
                <p>제15조 제1항</p>
                <p>제4호</p>
                <p>(계약의 이행)</p>
              </td>
              <td>
                <p>회원가입 및 관리</p>
                <p>
                  (회원 가입의사 확인, 회원제 서비스 제공에 따른 본인 식별·인증, 회원자격 유지·관리)
                </p>
              </td>
              <td>
                <p>아이디, 비밀번호, 성명, 휴대전화번호, 주소,</p>
                <p>본인확인정보(CI)</p>
              </td>
              <td rowSpan={3}>
                <p>
                  <strong>회원 탈퇴 시까지</strong>
                </p>
                <p>다만, 신규 가입 혜택 남용 등 부정이용 방지를 위해</p>
                <p>
                  <strong>최소한의 본인확인정보(CI)는 탈퇴 후 6개월까지</strong>
                </p>
                <p>
                  단, 전자상거래법상 거래 주체 식별 및 대금결제·재화공급 기록은{' '}
                  <strong>5년간 보관 후 파기</strong>
                </p>
                <p>(「전자상거래법」 제6조 및 동법 시행령 제6조제1항)</p>
              </td>
            </tr>
            <tr>
              <td>
                <p>개인정보보호법</p>
                <p>제15조 제1항</p>
                <p>제4호</p>
                <p>(계약의 이행)</p>
              </td>
              <td>
                <p>카카오 간편가입</p>
                <p>(간편 로그인을 통한 회원 식별, 본인 확인 및 회원관리)</p>
              </td>
              <td>
                <strong>(주)카카오로부터 제공받은</strong> 카카오 계정(이메일), 성명, 휴대전화번호,
                성별, 생년월일, 연계정보(CI)
              </td>
            </tr>
            <tr>
              <td>
                <p>개인정보보호법</p>
                <p>제15조 제1항</p>
                <p>제4호</p>
                <p>(계약의 이행)</p>
              </td>
              <td>
                <p>네이버 로그인</p>
                <p>(간편 로그인을 통한 회원 식별, 본인 확인 및 회원관리)</p>
              </td>
              <td>
                <strong>네이버(주)로부터 제공받은</strong> 네이버 아이디, 성명, 휴대전화번호,
                이메일주소, 성별, 생년월일, 연계정보(CI)
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
