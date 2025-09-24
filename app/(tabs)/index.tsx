import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Platform,
  Alert,
  Pressable,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
  KeyboardAvoidingView,
} from 'react-native';

import { Formik } from 'formik';
import * as Yup from 'yup';

const schema = Yup.object().shape({
  name: Yup.string().trim().min(2, 'Too short').required('Name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  message: Yup.string().trim().min(10, 'Min 10 chars.').required('Message is required'),
});

export default function HomeScreen({ route }) {
  const presetEmail = route?.params?.presetEmail || '';

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={[styles.container, { flexGrow: 1 }]}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.h1}>Contact</Text>

          <Formik
            initialValues={{ name: '', email: presetEmail, message: '' }}
            validationSchema={schema}
            onSubmit={async (values, { setSubmitting, resetForm }) => {
              try {
                await new Promise((r) => setTimeout(r, 1200)); // fake API delay
                Alert.alert('Submitted', `Thanks ${values.name}!`);
                resetForm(); // clears all input fields
              } catch (e) {
                Alert.alert('Error', 'Something went wrong.!!!!');
              } finally {
                setSubmitting(false); // stops loading spinner
              }
            }}

          >
            {({
              handleChange,
              handleSubmit,
              handleBlur,
              values,
              errors,
              touched,
              isSubmitting,
            }) => (
              <View style={{ gap: 12 }}>
                <Field
                  label="Name"
                  value={values.name}
                  onChangeText={handleChange('name')}
                  onBlur={handleBlur('name')}
                  error={touched.name && errors.name}
                />
                <Field
                  label="Email"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={values.email}
                  onChangeText={handleChange('email')}
                  onBlur={handleBlur('email')}
                  error={touched.email && errors.email}
                />
                <Field
                  label="Message"
                  multiline
                  value={values.message}
                  onChangeText={handleChange('message')}
                  onBlur={handleBlur('message')}
                  error={touched.message && errors.message}
                  style={{ height: 120, textAlignVertical: 'top' }}
                />

                <Pressable
                  style={styles.submit}
                  onPress={handleSubmit}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <ActivityIndicator />
                  ) : (
                    <Text style={styles.submitText}>Send</Text>
                  )}
                </Pressable>
              </View>
            )}
          </Formik>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Field({ label, error, style, ...props }) {
  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, error && styles.inputError, style]}
        placeholder={label}
        {...props}
      />
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, flex: 1, backgroundColor: '#f5f5f5' },
  h1: { fontSize: 24, fontWeight: '700', marginBottom: 12 },
  label: { fontWeight: '600', marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    backgroundColor: 'white',
  },
  inputError: { borderColor: '#B00020' },
  error: { color: '#B00020', marginTop: 4 },
  submit: {
    marginTop: 8,
    padding: 14,
    borderRadius: 8,
    backgroundColor: '#111',
     alignItems: 'center',
  },
  submitText: { color: 'white', fontWeight: '700' },
});
