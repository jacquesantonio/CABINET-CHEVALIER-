"use server"

import { z } from "zod"
import { createServerSupabaseClient } from "@/lib/supabase"

// Define a schema for email validation
const EmailSchema = z.object({
  email: z.string().email({ message: "Veuillez entrer une adresse email valide." }),
  language: z.string().default("fr"),
})

type SubscribeResult = { success: true; message: string } | { success: false; message: string }

export async function subscribeToNewsletter(formData: FormData): Promise<SubscribeResult> {
  try {
    // Extract and validate the email and language
    const email = formData.get("email")
    const language = formData.get("language") || "fr"

    const validatedFields = EmailSchema.safeParse({ email, language })

    if (!validatedFields.success) {
      return {
        success: false,
        message:
          validatedFields.error.flatten().fieldErrors.email?.[0] || "Une erreur s'est produite. Veuillez réessayer.",
      }
    }

    // Initialize Supabase client
    const supabase = createServerSupabaseClient()

    // Check if the table exists, if not create it
    const { error: tableCheckError } = await supabase.from("newsletter_subscribers").select("id").limit(1)

    if (tableCheckError && tableCheckError.message.includes("does not exist")) {
      // Table doesn't exist, create it
      const { error: createTableError } = await supabase.rpc("create_newsletter_table")

      if (createTableError) {
        console.error("Error creating table:", createTableError)
        return {
          success: false,
          message: "Erreur de configuration. Veuillez contacter l'administrateur.",
        }
      }
    }

    // Check if email already exists
    const { data: existingSubscriber } = await supabase
      .from("newsletter_subscribers")
      .select("id, status")
      .eq("email", validatedFields.data.email)
      .single()

    if (existingSubscriber) {
      // If already subscribed but inactive, reactivate
      if (existingSubscriber.status === "inactive") {
        await supabase
          .from("newsletter_subscribers")
          .update({ status: "active", updated_at: new Date().toISOString() })
          .eq("id", existingSubscriber.id)

        return {
          success: true,
          message:
            language === "fr"
              ? "Votre abonnement a été réactivé avec succès!"
              : "Your subscription has been successfully reactivated!",
        }
      }

      // Already subscribed and active
      return {
        success: true,
        message:
          language === "fr"
            ? "Vous êtes déjà abonné à notre newsletter!"
            : "You are already subscribed to our newsletter!",
      }
    }

    // Insert new subscriber
    const { error: insertError } = await supabase.from("newsletter_subscribers").insert({
      email: validatedFields.data.email,
      language: validatedFields.data.language,
      status: "active",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })

    if (insertError) {
      console.error("Error inserting subscriber:", insertError)
      return {
        success: false,
        message:
          language === "fr"
            ? "Une erreur s'est produite lors de l'inscription. Veuillez réessayer."
            : "An error occurred during subscription. Please try again.",
      }
    }

    return {
      success: true,
      message:
        language === "fr"
          ? "Merci pour votre inscription à notre newsletter!"
          : "Thank you for subscribing to our newsletter!",
    }
  } catch (error) {
    console.error("Newsletter subscription error:", error)
    return {
      success: false,
      message: "Une erreur s'est produite. Veuillez réessayer.",
    }
  }
}

