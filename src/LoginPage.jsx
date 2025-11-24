import React, { useState } from 'react';

const LoginPage = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  // GitHubOAuth配置
  const GitHub_id = 'Ov23liKKTbIFbRCy1KSv'; 
  const GitHub_url = encodeURIComponent('http://localhost:1112');
  const GitHub_oauth = `https://github.com/login/oauth/authorize?client_id=${GitHub_id}&redirect_uri=${GitHub_url}&scope=user:email`;
  // GitHub登录
  const GitHubLogin = () => {
    setLoading(true);
    window.location.href = GitHub_oauth;
  };

  const handleInputChange = (e) => {
    console.log("data====", e.target)
    const { name, value } = e.target;
    setFormData(res => ({
      ...res,
      [name]: value
    }));
  };
  const hadleLoginForm = (e) => {
    console.log('e-data:', formData);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <p className="login-text">ByteBase</p>
        </div>

        {/* 登录按钮 */}
        <div className="github-box">
          <button className="github-btn" onClick={GitHubLogin}>
            <div>
              <span>GitHub 登录</span>
            </div>
          </button>
        </div>

        {/* 登录表单 */}
        <form className="email-form">
        <div className="form-group">
            <label className="form-name">账号</label>
            <input
              type="username"
              id="username"
              name="username"
              className="form-input"
              value={formData.username}
              onChange={handleInputChange}
              placeholder="请输入您的邮箱或用户名"
              required
            />
          </div>

          <div className="form-group">
            <div className="password-header">
              <label className="form-name">密码</label>
              <a href="#" className="forgot-link">忘记密码？</a>
            </div>
            <input
              type="password"
              id="password"
              name="password"
              className="form-input"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="请输入您的密码"
              required
            />
          </div>

        <button className="email-btn" onSubmit={hadleLoginForm}>
          登录
        </button>
        </form>

        <div className='line'></div>

        <div className="login-footer">
          <p>
            <span>还没有账户？</span> <a href="#" className="footer-link">立即注册</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;