/** 마케팅 목적의 개인정보 수집 및 이용 동의 원문을 표시합니다. (Displays the supplied MarketingConsent document.) */
export function MarketingConsent() {
  return (
    <>
      <p>
        <strong>마케팅 목적의 개인정보 수집 및 이용 동의</strong>
      </p>
      <div className="legal-table">
        <table>
          <colgroup>
            <col style={{ width: '38.39%' }} />
            <col style={{ width: '32.56%' }} />
            <col style={{ width: '29.05%' }} />
          </colgroup>
          <thead>
            <tr>
              <th>
                <strong>수집 목적</strong>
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
                <p>마케팅, 광고, 이벤트 안내</p>
                <p>
                  (신규 서비스, 제품 개발 및 맞춤 서비스 제공, 이벤트 및 광고성 정보 제공 및
                  참여기회 제공)
                </p>
              </td>
              <td>ID, 성명, 생년월일, 이메일, 휴대전화번호</td>
              <td>
                <p>동의 철회 시까지</p>
                <p>또는 회원탈퇴 시까지</p>
              </td>
            </tr>
            <tr>
              <td>쿠폰 이용 (할인 쿠폰 발급·사용 처리 및 이용내역 관리)</td>
              <td>ID, 성명, 휴대폰 번호, 쿠폰 이용내역</td>
              <td>
                <strong>서비스 종료 시, 회원 탈퇴 시 또는 동의 철회 시까지</strong>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        마케팅 정보를 제공받고 싶지 않으시면, 언제든지 마이페이지 &gt; 회원정보관리에서 동의 철회가
        가능합니다.
      </p>
      <p>선택적인 개인정보 수집 및 이용에 동의하지 않을 권리가 있습니다.</p>
      <p>동의하지 않아도 서비스 이용이 가능합니다.</p>
      <p>
        다만, 동의하지 않을 경우 이벤트·광고성 정보 등 맞춤형 마케팅 정보 및 쿠폰 혜택 제공이
        제한됩니다.
      </p>
      <p>더 자세한 내용에 대해서는 개인정보처리방침을 참고하시기 바랍니다.</p>
    </>
  );
}
