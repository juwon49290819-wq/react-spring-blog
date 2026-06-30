function LoginBox(props) {
  return (
    <>
      {/* 회원가입 */}
      <div>
        <h4>회원가입</h4>

        <input
          type="text"
          value={props.signupEmail}
          placeholder="회원가입 이메일"
          onChange={function(e) {
            props.setSignupEmail(e.target.value);
          }}
        />

        <input
          type="password"
          value={props.signupPassword}
          placeholder="회원가입 비밀번호"
          onChange={function(e) {
            props.setSignupPassword(e.target.value);
          }}
        />

        <input
          type="text"
          value={props.signupName}
          placeholder="이름"
          onChange={function(e) {
            props.setSignupName(e.target.value);
          }}
        />

        <button onClick={props.signup}>회원가입</button>
      </div>

      {/* 로그인 */}
      <div>
        {
          props.loginUserName === ''
          ? (
            <>
              <input
                type="text"
                value={props.email}
                placeholder="이메일"
                onChange={function(e) {
                  props.setEmail(e.target.value);
                }}
              />

              <input
                type="password"
                value={props.password}
                placeholder="비밀번호"
                onChange={function(e) {
                  props.setPassword(e.target.value);
                }}
              />

              <button onClick={props.login}>로그인</button>
            </>
          )
          : (
            <>
              <p>{props.loginUserName}님 로그인 중</p>
              <button onClick={props.logout}>로그아웃</button>
            </>
          )
        }
      </div>
    </>
  );
}

export default LoginBox;