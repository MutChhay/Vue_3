<template>
  <TemplateModal :open="open" @close="open = false">
    <div class="p-4 sm:p-7">
      <!-- Title -->
      <div class="text-center">
        <h1 class="block text-2xl font-bold text-gray-800">Sign up</h1>
        <p class="mt-2 text-sm text-gray-600">
          Already have an account?
          <a
            class="text-blue-600 decoration-2 hover:underline focus:underline font-medium"
            href="#"
          >
            Sign in here
          </a>
        </p>
      </div>

      <!-- Social Login -->
      <div class="mt-5">
        <button
          type="button"
          class="w-full py-3 px-4 inline-flex justify-center items-center gap-x-2
                 text-sm font-medium rounded-lg border border-gray-200 bg-white
                 text-gray-800 shadow hover:bg-gray-50 focus:bg-gray-50"
        >
          <svg
            class="w-4 h-auto"
            width="46"
            height="47"
            viewBox="0 0 46 47"
            fill="none"
          >
            <path
              d="M46 24.0287C46 22.09 45.8533 20.68 45.5013 19.2112H23.4694V27.9356H36.4069C36.1429 30.1094 34.7347 33.37 31.5957 35.5731L31.5663 35.8669L38.5191 41.2719L38.9885 41.3306C43.4477 37.2181 46 31.1669 46 24.0287Z"
              fill="#4285F4"
            />
            <path
              d="M23.4694 47C29.8061 47 35.1161 44.9144 39.0179 41.3012L31.625 35.5437C29.6301 36.9244 26.9898 37.8937 23.4987 37.8937C17.2793 37.8937 12.0281 33.7812 10.1505 28.1412L9.88649 28.1706L2.61097 33.7812L2.52296 34.0456C6.36608 41.7125 14.287 47 23.4694 47Z"
              fill="#34A853"
            />
            <path
              d="M10.1212 28.1413C9.62245 26.6725 9.32908 25.1156 9.32908 23.5C9.32908 21.8844 9.62245 20.3275 10.0918 18.8588V18.5356L2.75765 12.8369L2.52296 12.9544C0.909439 16.1269 0 19.7106 0 23.5C0 27.2894 0.909439 30.8731 2.49362 34.0456L10.1212 28.1413Z"
              fill="#FBBC05"
            />
            <path
              d="M23.4694 9.07688C27.8699 9.07688 30.8622 10.9863 32.5344 12.5725L39.1645 6.11C35.0867 2.32063 29.8061 0 23.4694 0C14.287 0 6.36607 5.2875 2.49362 12.9544L10.0918 18.8588C11.9987 13.1894 17.25 9.07688 23.4694 9.07688Z"
              fill="#EB4335"
            />
          </svg>
          Sign up with Google
        </button>

        <div
          class="py-3 flex items-center text-xs text-gray-400 uppercase
                 before:flex-1 before:border-t before:border-gray-200 before:me-6
                 after:flex-1 after:border-t after:border-gray-200 after:ms-6"
        >
          Or
        </div>

        <!-- ✅ VeeValidate Form -->
        <Form @submit="onSubmit" class="grid gap-y-4">
          <!-- Email -->
          <div>
            <label for="email" class="block text-sm mb-2">Email address</label>
            <Field
              id="email"
              name="email"
              type="email"
              class="py-2.5 px-4 block w-full border-gray-200 rounded-lg sm:text-sm
                     focus:border-blue-500 focus:ring-blue-500"
              rules="required|email"
            />
            <ErrorMessage
              name="email"
              class="text-xs text-red-600 mt-2"
            />
          </div>

          <!-- Password -->
          <div>
            <label for="password" class="block text-sm mb-2">Password</label>
            <Field
              id="password"
              name="password"
              type="password"
              class="py-2.5 px-4 block w-full border-gray-200 rounded-lg sm:text-sm
                     focus:border-blue-500 focus:ring-blue-500"
              rules="required|min:8"
            />
            <ErrorMessage
              name="password"
              class="text-xs text-red-600 mt-2"
            />
          </div>

          <!-- Confirm Password -->
          <div>
            <label for="confirmPassword" class="block text-sm mb-2"
              >Confirm Password</label
            >
            <Field
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              class="py-2.5 px-4 block w-full border-gray-200 rounded-lg sm:text-sm
                     focus:border-blue-500 focus:ring-blue-500"
              :rules="confirmPasswordRule"
            />
            <ErrorMessage
              name="confirmPassword"
              class="text-xs text-red-600 mt-2"
            />
          </div>

          <!-- Checkbox -->
          <div class="flex items-center">
            <Field
              name="terms"
              type="checkbox"
              class="shrink-0 mt-0.5 border-gray-200 rounded-sm text-blue-600 focus:ring-blue-500"
              rules="required"
            />
            <label class="ms-3 text-sm"
              >I accept the
              <a href="#" class="text-blue-600 hover:underline">Terms and Conditions</a></label
            >
          </div>
          <ErrorMessage
            name="terms"
            class="text-xs text-red-600 mt-2"
          />

          <!-- Buttons -->
          <button
            type="submit"
            class="w-full py-3 px-4 inline-flex justify-center items-center gap-x-2
                   text-sm font-medium rounded-lg border border-transparent bg-blue-600
                   text-white hover:bg-blue-700 focus:bg-blue-700"
          >
            Sign up
          </button>
          <button
            type="button"
            @click="open = false"
            class="w-full py-3 px-4 inline-flex justify-center items-center gap-x-2
                   text-sm font-medium rounded-lg border border-transparent bg-gray-200
                   text-gray-800 hover:bg-gray-300 focus:bg-gray-300"
          >
            Cancel
          </button>
        </Form>
      </div>
    </div>
  </TemplateModal>
</template>

<script>
import { ref } from 'vue'
import { Field, Form, ErrorMessage } from 'vee-validate'
import * as yup from 'yup'
import TemplateModal from './TemplateModal.vue'

export default {
  name: 'registerModule',
  components: { TemplateModal, Form, Field, ErrorMessage },
  data() {
    const open = ref(true) // default open (you can control it from parent)

    const confirmPasswordRule = (value, { password }) => {
      if (value !== password) return 'Passwords do not match'
      return true
    }

    const onSubmit = (values) => {
      console.log('✅ Form submitted:', values)
      alert('Registered successfully!')
    }

    return { open, confirmPasswordRule, onSubmit }
  },
}
</script>

<style scoped>
.modal {
  position: fixed;
  z-index: 999;
  top: 10%;
  left: 50%;
  width: 500px;
  margin-left: -150px;
}
</style>
