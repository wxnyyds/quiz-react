import { Layout , Menu  } from 'antd';
import { UserOutlined, VideoCameraOutlined } from '@ant-design/icons';
import SearchUser from './components/SearchUser.js';
import UserTable from './components/UserTable.js';
import {useState} from 'react';
import SearchQuestion from './components/SearchQuestion.js';
import QuestionTable from './components/QuestionTable.js';
import './App.css';

const { Header, Footer, Sider, Content } = Layout;

const App = () => {
  
  const [selectedKey, setSelectedKey] = useState('1');


  return (
    <>
    <Layout className="app-shell">
      <Header className="app-header">
        <h1 className="app-title">Quiz管理系统</h1>
      </Header>
      <Layout className="app-inner">
        <Sider className="app-sider" width={220}>
          <Menu
            theme="light"
            mode="inline"
            defaultSelectedKeys={['1']}
            onClick={({ key }) => setSelectedKey(key)}
            style={{ background: 'transparent', borderRight: 'none' }}
            items={[
              { key: '1', icon: <UserOutlined />, label: '用户管理' },
              { key: '2', icon: <VideoCameraOutlined />, label: '题目管理' }
            ]}
          />
        </Sider>
        <Content className="app-content">
          <div className="content-surface">
            {selectedKey === '1' && (
              <>
                <SearchUser />
                <UserTable />
              </>
            )}
            {selectedKey === '2' && (
              <>
                <SearchQuestion />
                <QuestionTable />
              </>
            )}
          </div>
        </Content>

      </Layout>
      <Footer className="app-footer">Quiz管理系统 ©2025 Created by xnwang</Footer>
    </Layout>
  </>
);
}
export default App;
