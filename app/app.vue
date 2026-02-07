<template>
  <div class="container mt-3">
    <div class="row">
      <div class="col">
        <h1>Учётные записи</h1>
      </div>
      <div class="col-auto">
        <button class="btn btn-primary" @click="addAccount">
          <i class="bi bi-plus"></i>
        </button>
      </div>
    </div>
    <div class="row mt-2">
      <div class="col">
        <div class="alert alert-primary" role="alert">
          Для указания нескольких меток для одной пары логин/пароль используйте разделитель ;
        </div>
      </div>
    </div>
    <div class="row mt-1">
      <div class="col">
        <table class="table">
          <thead>
            <tr>
              <th scope="col">Метки</th>
              <th scope="col">Тип записи</th>
              <th scope="col">Логин</th>
              <th scope="col">Пароль</th>
              <th scope="col">Действия</th>
            </tr>
          </thead>
          <tbody>
            <template v-for="(user, index) of users" :key="index">
              <tr>
                <th scope="row">
                  <input type="text" class="form-control" v-model="user.labels">
                </th>
                <td>
                  <select class="form-select" v-model="user.type">
                    <option value="local">Локальная</option>
                    <option value="ldap">LDAP</option>
                  </select>
                </td>
                <template v-if="user.type == 'local'">
                  <td>
                    <input type="text" class="form-control" :class="(user.usernameInvalidFlag) ? 'is-invalid' : ''"
                      v-model="user.username" @blur="validateAndSaveAccount(index)">
                  </td>
                  <td>
                    <input type="password" class="form-control" :class="(user.passwordInvalidFlag) ? 'is-invalid' : ''"
                      v-model="user.password" @blur="validateAndSaveAccount(index)">
                  </td>
                </template>
                <template v-if="user.type == 'ldap'">
                  <td colspan="2">
                    <input type="text" class="form-control" :class="(user.usernameInvalidFlag) ? 'is-invalid' : ''"
                      v-model="user.username" @blur="validateAndSaveAccount(index)">
                  </td>
                </template>
                <td>
                  <button class="btn btn-danger p-0" @click="accountsStore.deleteAccount(index)">
                    <i class="bi bi-trash-fill"></i>
                  </button>
                </td>
              </tr>
            </template>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { createPinia } from 'pinia';

import { useAccountsStore } from '@/../stores/accounts.store';

const pinia = createPinia();

useNuxtApp().vueApp.use(pinia);

const accountsStore = useAccountsStore();

const users: Ref<{
  labels: string,
  type: string,
  username: string,
  usernameInvalidFlag: boolean,
  password: string | null,
  passwordInvalidFlag: boolean
}[]> = ref([]);

onMounted(() => {
  users.value = [];
  accountsStore.getAccounts.forEach(account => {
    users.value.push({
      labels: account.labels.map(label => label.text).join('; '),
      type: account.type,
      username: account.username,
      usernameInvalidFlag: false,
      password: account.password,
      passwordInvalidFlag: false
    });
  });
});

function addAccount() {
  users.value.push({
    labels: '',
    type: 'local',
    username: '',
    usernameInvalidFlag: false,
    password: null,
    passwordInvalidFlag: false
  });
}

function validateAndSaveAccount(index: number) {
  const user = users.value[index];

  if (!user) {
    return;
  }

  if (user.type === 'local') {
    if (!user.username) {
      user.usernameInvalidFlag = true;
      return;
    }
    if (!user.password) {
      user.passwordInvalidFlag = true;
      return;
    }
  }

  if (user.type === 'ldap' && !user.username) {
    user.usernameInvalidFlag = true;
    return;
  }

  user.usernameInvalidFlag = false;
  user.passwordInvalidFlag = false;

  accountsStore.updateAccount(index, {
    labels: user.labels,
    type: user.type,
    username: user.username,
    password: user.password
  });
}
</script>

<style>
/* Import Bootstrap */
@import "../node_modules/bootstrap/scss/bootstrap.scss";

/* Import Bootstrap Icons */
@import "bootstrap-icons/font/bootstrap-icons";
</style>