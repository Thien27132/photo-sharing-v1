import React, { useState, useEffect } from 'react';
import { List, ListItem, ListItemText, Divider, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import fetchModel from '../../lib/fetchModelData'; // Import hàm fetch

function UserList() {
  const [users, setUsers] = useState([]); // Khởi tạo state rỗng

  useEffect(() => {
    // Gọi API lấy danh sách người dùng
    fetchModel("/user/list")
      .then((response) => {
        setUsers(response.data); // Cập nhật state khi dữ liệu về
      })
      .catch((err) => console.log("Lỗi:", err));
  }, []);

  return (
    <div>
      <Typography variant="h6">Người dùng</Typography>
      <List component="nav">
        {users.map((user) => (
          <div key={user._id}>
            <ListItem button component={Link} to={`/users/${user._id}`}>
              <ListItemText primary={`${user.first_name} ${user.last_name}`} />
            </ListItem>
            <Divider />
          </div>
        ))}
      </List>
    </div>
  );
}

export default UserList;